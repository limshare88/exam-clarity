-- AI credit tracker: the app estimates how much prepaid credit is left on each AI provider
-- (Gemini, Anthropic, OpenAI) by logging what every AI call costs, and warns when the
-- estimate drops below a limit. Providers don't let an app read the real balance, so the
-- owner types the balance in whenever they top up (admin page -> "AI credit").

CREATE TABLE IF NOT EXISTS public.api_credit_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  usd_to_myr numeric NOT NULL DEFAULT 4.3,
  warn_below_myr numeric NOT NULL DEFAULT 10,
  alert_email text
);
INSERT INTO public.api_credit_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.api_credits (
  provider text PRIMARY KEY CHECK (provider IN ('gemini', 'anthropic', 'openai')),
  currency text NOT NULL CHECK (currency IN ('MYR', 'USD')),
  balance numeric NOT NULL DEFAULT 0,        -- balance typed in at balance_set_at, in `currency`
  spent_usd numeric NOT NULL DEFAULT 0,      -- estimated spend since balance_set_at, in USD
  balance_set_at timestamptz NOT NULL DEFAULT now(),
  alert_sent_at timestamptz                  -- set once the low-credit email has gone out
);

CREATE TABLE IF NOT EXISTS public.api_usage_log (
  id bigserial PRIMARY KEY,
  provider text NOT NULL,
  model text NOT NULL,
  input_tokens integer NOT NULL DEFAULT 0,
  output_tokens integer NOT NULL DEFAULT 0,
  cost_usd numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Starting balances (typed in on 3 Dec 2026). Change them any time from the admin page.
INSERT INTO public.api_credits (provider, currency, balance) VALUES
  ('gemini', 'MYR', 49.82),
  ('anthropic', 'USD', 4.81),
  ('openai', 'USD', 4.32)
ON CONFLICT (provider) DO NOTHING;

ALTER TABLE public.api_credit_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_usage_log ENABLE ROW LEVEL SECURITY;

-- Signed-in users can read the status (so the banner can show); nobody writes directly,
-- writes go through the functions below.
DROP POLICY IF EXISTS "read credit settings" ON public.api_credit_settings;
CREATE POLICY "read credit settings" ON public.api_credit_settings FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "read credits" ON public.api_credits;
CREATE POLICY "read credits" ON public.api_credits FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "read usage log" ON public.api_usage_log;
CREATE POLICY "read usage log" ON public.api_usage_log FOR SELECT TO authenticated USING (true);

CREATE OR REPLACE FUNCTION public.record_api_usage(
  p_provider text, p_model text, p_input integer, p_output integer, p_cost_usd numeric
) RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  WITH ins AS (
    INSERT INTO public.api_usage_log (provider, model, input_tokens, output_tokens, cost_usd)
    VALUES (p_provider, p_model, GREATEST(p_input, 0), GREATEST(p_output, 0), GREATEST(p_cost_usd, 0))
  )
  UPDATE public.api_credits SET spent_usd = spent_usd + GREATEST(p_cost_usd, 0) WHERE provider = p_provider;
$$;

-- Typing in a new balance (after a top-up, or to correct the estimate) restarts the count.
CREATE OR REPLACE FUNCTION public.set_api_credit(p_provider text, p_currency text, p_balance numeric)
RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  INSERT INTO public.api_credits (provider, currency, balance, spent_usd, balance_set_at, alert_sent_at)
  VALUES (p_provider, p_currency, p_balance, 0, now(), NULL)
  ON CONFLICT (provider) DO UPDATE
    SET currency = EXCLUDED.currency, balance = EXCLUDED.balance, spent_usd = 0,
        balance_set_at = now(), alert_sent_at = NULL;
$$;

CREATE OR REPLACE FUNCTION public.set_api_credit_settings(p_usd_to_myr numeric, p_warn_below_myr numeric, p_alert_email text)
RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE public.api_credit_settings
  SET usd_to_myr = p_usd_to_myr, warn_below_myr = p_warn_below_myr, alert_email = NULLIF(trim(p_alert_email), '')
  WHERE id = 1;
$$;

-- Returns true for exactly one caller per low-credit episode, so only one email is sent.
CREATE OR REPLACE FUNCTION public.claim_api_credit_alert(p_provider text)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE claimed integer;
BEGIN
  UPDATE public.api_credits SET alert_sent_at = now()
  WHERE provider = p_provider AND alert_sent_at IS NULL;
  GET DIAGNOSTICS claimed = ROW_COUNT;
  RETURN claimed > 0;
END;
$$;

REVOKE ALL ON FUNCTION public.record_api_usage(text, text, integer, integer, numeric) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.set_api_credit(text, text, numeric) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.set_api_credit_settings(numeric, numeric, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.claim_api_credit_alert(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.record_api_usage(text, text, integer, integer, numeric) TO authenticated;
GRANT EXECUTE ON FUNCTION public.set_api_credit(text, text, numeric) TO authenticated;
GRANT EXECUTE ON FUNCTION public.set_api_credit_settings(numeric, numeric, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.claim_api_credit_alert(text) TO authenticated;
