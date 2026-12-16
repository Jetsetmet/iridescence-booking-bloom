CREATE TABLE public.payment_email_deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_ref text NOT NULL,
  kind text NOT NULL,
  template_name text NOT NULL,
  recipient text NOT NULL,
  template_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'queued')),
  attempts integer NOT NULL DEFAULT 0,
  claimed_at timestamptz,
  queued_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (payment_ref, kind)
);
GRANT ALL ON public.payment_email_deliveries TO service_role;
ALTER TABLE public.payment_email_deliveries ENABLE ROW LEVEL SECURITY;
-- No policies on purpose: only server code using the service role reads or writes deliveries.

ALTER TABLE public.leads ADD COLUMN meditation_email_by_app boolean NOT NULL DEFAULT false;

DROP TRIGGER queue_meditation_email_for_lead ON public.leads;
CREATE TRIGGER queue_meditation_email_for_lead
  AFTER INSERT ON public.leads
  FOR EACH ROW
  WHEN (NOT NEW.meditation_email_by_app)
  EXECUTE FUNCTION public.queue_meditation_email_for_lead();