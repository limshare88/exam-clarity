// Server-only: logs what each AI call cost, and sends the low-credit email (optional).
// Never throws -- tracking must never break an AI call.
import { getRequest } from "@tanstack/react-start/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  computeStatus,
  costUsd,
  fmtMyr,
  PROVIDER_SHORT,
  type CreditRow,
  type CreditSettings,
  type Provider,
} from "@/lib/credits";

function requestClient(): SupabaseClient | null {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  const auth = getRequest()?.headers.get("authorization");
  if (!url || !key || !auth) return null;
  return createClient(url, key, {
    global: { headers: { Authorization: auth } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function sendCreditEmail(to: string, subject: string, text: string): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY is not set on the server." };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from: process.env["CREDIT_ALERT_FROM"] || "Exam Clarity <onboarding@resend.dev>",
        to: [to],
        subject,
        text,
      }),
    });
    if (!res.ok) return { ok: false, error: `Email service said ${res.status}: ${(await res.text()).slice(0, 160)}` };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Email could not be sent." };
  }
}

export async function recordUsage(provider: Provider, model: string, inputTokens: number, outputTokens: number): Promise<void> {
  try {
    const db = requestClient();
    if (!db) return;
    await db.rpc("record_api_usage", {
      p_provider: provider,
      p_model: model,
      p_input: Math.round(inputTokens),
      p_output: Math.round(outputTokens),
      p_cost_usd: costUsd(provider, model, inputTokens, outputTokens),
    });

    const [{ data: rows }, { data: settings }] = await Promise.all([
      db.from("api_credits").select("*"),
      db.from("api_credit_settings").select("*").eq("id", 1).maybeSingle(),
    ]);
    if (!rows || !settings) return;
    const cfg = settings as CreditSettings;
    if (!cfg.alert_email) return;
    const status = computeStatus(rows as CreditRow[], {
      usd_to_myr: Number(cfg.usd_to_myr),
      warn_below_myr: Number(cfg.warn_below_myr),
      alert_email: cfg.alert_email,
    }).find((s) => s.provider === provider);
    if (!status?.low) return;

    // Only one email per low-credit episode; typing in a new balance re-arms it.
    const { data: claimed } = await db.rpc("claim_api_credit_alert", { p_provider: provider });
    if (!claimed) return;
    await sendCreditEmail(
      cfg.alert_email,
      `Exam Clarity: ${PROVIDER_SHORT[provider]} credit is running low`,
      `${PROVIDER_SHORT[provider]} credit is estimated at about ${fmtMyr(status.remainingMyr)}, below your ${fmtMyr(Number(cfg.warn_below_myr))} limit.\n\n` +
        `Top it up soon, then type the new balance into the "AI credit" box on the Exam Clarity admin page so the estimate restarts.\n\n` +
        `This is an estimate from the app's own usage log, not the provider's exact balance.`,
    );
  } catch (e) {
    console.warn("[credits] could not record usage", e);
  }
}
