
CREATE TABLE public.complaint_submissions_log (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ip_address TEXT NOT NULL,
  email TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX idx_complaint_log_ip_created ON public.complaint_submissions_log (ip_address, created_at DESC);

GRANT ALL ON public.complaint_submissions_log TO service_role;

ALTER TABLE public.complaint_submissions_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "No public access to submissions log"
ON public.complaint_submissions_log
FOR ALL
USING (false)
WITH CHECK (false);
