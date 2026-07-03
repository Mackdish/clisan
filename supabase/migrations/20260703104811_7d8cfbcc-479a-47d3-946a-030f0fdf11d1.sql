
CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('contact','quote','consultation','newsletter','training')),
  name TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  organization TEXT,
  service_slug TEXT,
  industry_slug TEXT,
  program_slug TEXT,
  message TEXT,
  preferred_date TIMESTAMPTZ,
  source_page TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.leads TO anon, authenticated;
GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Anyone (including anonymous visitors) may submit a lead.
CREATE POLICY "Anyone can submit a lead"
  ON public.leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email IS NOT NULL
    AND length(email) BETWEEN 3 AND 255
    AND length(coalesce(name,'')) <= 200
    AND length(coalesce(message,'')) <= 5000
    AND length(coalesce(organization,'')) <= 200
    AND length(coalesce(phone,'')) <= 40
  );

-- Reads are intentionally restricted; only service_role (edge functions / admin) can query submissions.

CREATE INDEX idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX idx_leads_type ON public.leads (type);
