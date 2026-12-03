// Shared (client + server) logic for the AI credit tracker: what each call costs and how
// much credit is estimated to be left. Providers don't expose the real prepaid balance, so
// the remaining amount is: balance typed in at the last top-up - estimated spend since.

export type Provider = "gemini" | "anthropic" | "openai";
export const PROVIDERS: Provider[] = ["gemini", "anthropic", "openai"];
export const PROVIDER_LABEL: Record<Provider, string> = {
  gemini: "Gemini (paper reading)",
  anthropic: "Anthropic Claude (English coach)",
  openai: "OpenAI (other subjects' coach)",
};
export const PROVIDER_SHORT: Record<Provider, string> = {
  gemini: "Gemini",
  anthropic: "Anthropic",
  openai: "OpenAI",
};

type Price = { inPerM: number; outPerM: number };

/** USD per 1M tokens. Checked 3 Dec 2026 against the providers' published pricing.
 * Update here if a provider changes its prices or the app switches model. */
export function priceFor(provider: Provider, model: string, now = new Date()): Price {
  if (provider === "gemini") {
    // Gemini 3.8 Flash: introductory rate until 31 Dec 2026, doubles on 1 Jan 2027.
    // Output price includes "thinking" tokens.
    return now.getTime() < Date.UTC(2027, 0, 1)
      ? { inPerM: 0.75, outPerM: 3.75 }
      : { inPerM: 1.5, outPerM: 7.5 };
  }
  if (provider === "anthropic") {
    // Claude Haiku 4.5
    return { inPerM: 1, outPerM: 5 };
  }
  // OpenAI gpt-5.4-mini
  void model;
  return { inPerM: 0.75, outPerM: 4.5 };
}

export function costUsd(provider: Provider, model: string, inputTokens: number, outputTokens: number, now = new Date()): number {
  const p = priceFor(provider, model, now);
  return (inputTokens * p.inPerM + outputTokens * p.outPerM) / 1_000_000;
}

export type CreditRow = {
  provider: Provider;
  currency: "MYR" | "USD";
  balance: number;
  spent_usd: number;
  balance_set_at: string;
  alert_sent_at: string | null;
};
export type CreditSettings = { usd_to_myr: number; warn_below_myr: number; alert_email: string | null };

export type CreditStatus = {
  provider: Provider;
  currency: "MYR" | "USD";
  balanceTyped: number;
  balanceSetAt: string;
  estSpentMyr: number;
  remainingMyr: number;
  remainingNative: number;
  low: boolean;
  empty: boolean;
};

export function computeStatus(rows: CreditRow[], settings: CreditSettings): CreditStatus[] {
  const rate = settings.usd_to_myr;
  return rows
    .filter((r) => PROVIDERS.includes(r.provider))
    .map((r) => {
      const balanceMyr = r.currency === "MYR" ? Number(r.balance) : Number(r.balance) * rate;
      const spentMyr = Number(r.spent_usd) * rate;
      const remainingMyr = balanceMyr - spentMyr;
      const remainingNative = r.currency === "MYR" ? remainingMyr : remainingMyr / rate;
      return {
        provider: r.provider,
        currency: r.currency,
        balanceTyped: Number(r.balance),
        balanceSetAt: r.balance_set_at,
        estSpentMyr: spentMyr,
        remainingMyr,
        remainingNative,
        low: remainingMyr < settings.warn_below_myr,
        empty: remainingMyr <= 0,
      };
    })
    .sort((a, b) => PROVIDERS.indexOf(a.provider) - PROVIDERS.indexOf(b.provider));
}

export function fmtMyr(n: number): string {
  return `RM${Math.max(n, 0).toFixed(2)}`;
}
export function fmtNative(n: number, currency: "MYR" | "USD"): string {
  return currency === "MYR" ? fmtMyr(n) : `$${Math.max(n, 0).toFixed(2)}`;
}
