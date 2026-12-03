import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCreditStatus, saveCreditBalance, saveCreditSettings, sendTestCreditEmail } from "@/lib/credits.functions";
import { fmtMyr, fmtNative, PROVIDER_LABEL, type Provider } from "@/lib/credits";

/** Owner panel: estimated credit left per provider, a box to type in the real balance after
 * each top-up, and the warning limit / exchange rate / alert email. */
export function CreditPanel() {
  const qc = useQueryClient();
  const load = useServerFn(getCreditStatus);
  const saveBalance = useServerFn(saveCreditBalance);
  const saveSettings = useServerFn(saveCreditSettings);
  const testEmail = useServerFn(sendTestCreditEmail);
  const { data, isLoading } = useQuery({ queryKey: ["credit-status"], queryFn: () => load() });

  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [rate, setRate] = useState("");
  const [warn, setWarn] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!data) return;
    setRate(String(data.settings.usd_to_myr));
    setWarn(String(data.settings.warn_below_myr));
    setEmail(data.settings.alert_email ?? "");
  }, [data]);

  if (isLoading) return null;
  if (!data) {
    return (
      <section className="surface-card space-y-2 p-5">
        <h2 className="text-xl font-bold">💳 AI credit</h2>
        <p className="text-base">
          The credit tracker isn't set up yet. Run the SQL file <code>supabase/migrations/20261203000000_api_credit_tracker.sql</code> in the
          Supabase SQL Editor, then reload this page.
        </p>
      </section>
    );
  }

  async function run(fn: () => Promise<unknown>, done: string) {
    setBusy(true);
    try {
      await fn();
      toast.success(done);
      await qc.invalidateQueries({ queryKey: ["credit-status"] });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "That did not work.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="surface-card space-y-4 p-5">
      <div>
        <h2 className="text-xl font-bold">💳 AI credit</h2>
        <p className="text-sm text-muted-foreground">
          Estimated from what the app has used since you last typed in a balance. The providers don't share the exact balance, so after each
          top-up type the real figure from their dashboard. Treat the numbers as "about".
        </p>
      </div>

      {data.statuses.map((s) => {
        const key = s.provider as Provider;
        return (
          <div key={key} className={`space-y-2 rounded-2xl border-2 p-3 ${s.low ? "border-amber-300 bg-amber-50" : "border-border"}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-bold">{PROVIDER_LABEL[key]}</span>
              <span className="text-lg font-bold">
                ≈ {fmtNative(s.remainingNative, s.currency)} left
                {s.currency === "USD" ? <span className="text-sm font-normal"> ({fmtMyr(s.remainingMyr)})</span> : null}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Set to {fmtNative(s.balanceTyped, s.currency)} on {format(new Date(s.balanceSetAt), "d MMM, h:mm a")}
            </p>
            <div className="flex items-end gap-2">
              <div className="flex-1 space-y-1">
                <Label htmlFor={`bal-${key}`}>New balance ({s.currency === "MYR" ? "RM" : "US$"})</Label>
                <Input
                  id={`bal-${key}`}
                  inputMode="decimal"
                  placeholder={s.currency === "MYR" ? "e.g. 49.82" : "e.g. 4.81"}
                  value={inputs[key] ?? ""}
                  onChange={(e) => setInputs((p) => ({ ...p, [key]: e.target.value }))}
                  className="tap-lg rounded-2xl border-2 text-base"
                />
              </div>
              <Button
                disabled={busy || !(inputs[key] ?? "").trim()}
                onClick={() =>
                  run(async () => {
                    await saveBalance({ data: { provider: key, currency: s.currency, balance: Number(inputs[key]) } });
                    setInputs((p) => ({ ...p, [key]: "" }));
                  }, `${PROVIDER_LABEL[key]} balance saved.`)
                }
                className="tap-lg rounded-2xl"
              >
                Save
              </Button>
            </div>
          </div>
        );
      })}

      <div className="space-y-3 rounded-2xl border-2 border-border p-3">
        <p className="font-bold">Warning settings</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="warn-limit">Warn when any provider is below (RM)</Label>
            <Input id="warn-limit" inputMode="decimal" value={warn} onChange={(e) => setWarn(e.target.value)} className="tap-lg rounded-2xl border-2 text-base" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="usd-rate">RM per US$1</Label>
            <Input id="usd-rate" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} className="tap-lg rounded-2xl border-2 text-base" />
          </div>
        </div>
        <div className="space-y-1">
          <Label htmlFor="alert-email">Email me when credit is low (optional)</Label>
          <Input id="alert-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="tap-lg rounded-2xl border-2 text-base" />
          <p className="text-sm text-muted-foreground">Needs the email service set up on the server (see README). The banner works without it.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            disabled={busy}
            onClick={() =>
              run(() => saveSettings({ data: { usdToMyr: Number(rate), warnBelowMyr: Number(warn), alertEmail: email } }), "Warning settings saved.")
            }
            className="tap-lg rounded-2xl"
          >
            Save settings
          </Button>
          <Button variant="outline" disabled={busy || !email.trim()} onClick={() => run(() => testEmail(), "Test email sent — check your inbox.")} className="tap-lg rounded-2xl">
            Send test email
          </Button>
        </div>
      </div>
    </section>
  );
}
