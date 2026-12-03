import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { computeStatus, PROVIDERS, type CreditRow, type CreditSettings, type CreditStatus, type Provider } from "@/lib/credits";

// The credit tables were added after the generated database types, so they are queried
// through an untyped client.
type Db = SupabaseClient;

export type CreditOverview = {
  statuses: CreditStatus[];
  settings: CreditSettings;
  anyLow: boolean;
};

export const getCreditStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<CreditOverview | null> => {
    const db = context.supabase as unknown as Db;
    const [{ data: rows, error: e1 }, { data: settings, error: e2 }] = await Promise.all([
      db.from("api_credits").select("*"),
      db.from("api_credit_settings").select("*").eq("id", 1).maybeSingle(),
    ]);
    // Tables not created yet (migration not run) -> no banner, no error for the student.
    if (e1 || e2 || !rows || !settings) return null;
    const cfg: CreditSettings = {
      usd_to_myr: Number(settings.usd_to_myr),
      warn_below_myr: Number(settings.warn_below_myr),
      alert_email: (settings.alert_email as string | null) ?? null,
    };
    const statuses = computeStatus(rows as CreditRow[], cfg);
    return { statuses, settings: cfg, anyLow: statuses.some((s) => s.low) };
  });

export const saveCreditBalance = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { provider: Provider; currency: "MYR" | "USD"; balance: number }) => input)
  .handler(async ({ data, context }) => {
    if (!PROVIDERS.includes(data.provider)) throw new Error("Unknown provider.");
    if (data.currency !== "MYR" && data.currency !== "USD") throw new Error("Unknown currency.");
    if (!Number.isFinite(data.balance) || data.balance < 0 || data.balance > 100000) throw new Error("Enter a balance between 0 and 100000.");
    const db = context.supabase as unknown as Db;
    const { error } = await db.rpc("set_api_credit", {
      p_provider: data.provider,
      p_currency: data.currency,
      p_balance: data.balance,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const saveCreditSettings = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { usdToMyr: number; warnBelowMyr: number; alertEmail: string }) => input)
  .handler(async ({ data, context }) => {
    if (!Number.isFinite(data.usdToMyr) || data.usdToMyr < 1 || data.usdToMyr > 20) throw new Error("Enter a USD to RM rate between 1 and 20.");
    if (!Number.isFinite(data.warnBelowMyr) || data.warnBelowMyr < 0 || data.warnBelowMyr > 100000) throw new Error("Enter a warning limit of 0 or more.");
    const email = data.alertEmail.trim();
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error("That email address doesn't look right.");
    const db = context.supabase as unknown as Db;
    const { error } = await db.rpc("set_api_credit_settings", {
      p_usd_to_myr: data.usdToMyr,
      p_warn_below_myr: data.warnBelowMyr,
      p_alert_email: email,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const sendTestCreditEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const db = context.supabase as unknown as Db;
    const { data } = await db.from("api_credit_settings").select("alert_email").eq("id", 1).maybeSingle();
    const to = (data?.alert_email as string | null) ?? "";
    if (!to) throw new Error("Save an alert email address first.");
    const { sendCreditEmail } = await import("@/lib/usage.server");
    const res = await sendCreditEmail(to, "Exam Clarity: test email", "This is a test. If you can read this, low-credit emails will reach you.");
    if (!res.ok) throw new Error(res.error ?? "Email could not be sent.");
    return { ok: true };
  });
