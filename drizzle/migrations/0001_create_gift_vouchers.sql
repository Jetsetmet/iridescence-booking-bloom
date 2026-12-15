CREATE TABLE public.gift_vouchers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  purchaser_name text NOT NULL,
  purchaser_email text NOT NULL,
  recipient_name text,
  duration integer NOT NULL CHECK (duration IN (60, 90)),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid')),
  amount_paid integer,
  currency text,
  stripe_session_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz
);
GRANT ALL ON public.gift_vouchers TO service_role;
ALTER TABLE public.gift_vouchers ENABLE ROW LEVEL SECURITY;
-- No policies on purpose: only server code using the service role reads or writes vouchers.