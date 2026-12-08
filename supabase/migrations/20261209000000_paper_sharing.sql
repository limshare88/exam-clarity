-- Read-only sharing of question papers and marking schemes with named accounts.
-- Rows in paper_shares are added only from the Supabase SQL editor: signed-in users have
-- no way to insert, change or remove them.
CREATE TABLE IF NOT EXISTS public.paper_shares (
  owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  viewer_email text NOT NULL CHECK (viewer_email = lower(viewer_email) AND position('@' in viewer_email) > 1),
  PRIMARY KEY (owner_id, viewer_email)
);

ALTER TABLE public.paper_shares ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.paper_shares FROM anon, authenticated;
GRANT SELECT ON public.paper_shares TO authenticated;
GRANT ALL ON public.paper_shares TO service_role;

DROP POLICY IF EXISTS "see own shares" ON public.paper_shares;
CREATE POLICY "see own shares" ON public.paper_shares FOR SELECT TO authenticated
  USING (owner_id = auth.uid() OR viewer_email = lower(auth.jwt() ->> 'email'));

DROP POLICY IF EXISTS "read shared questions" ON public.exam_questions;
CREATE POLICY "read shared questions" ON public.exam_questions FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.paper_shares s
    WHERE s.owner_id = exam_questions.user_id AND s.viewer_email = lower(auth.jwt() ->> 'email')
  ));

DROP POLICY IF EXISTS "read shared mark schemes" ON public.mark_schemes;
CREATE POLICY "read shared mark schemes" ON public.mark_schemes FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.paper_shares s
    WHERE s.owner_id = mark_schemes.user_id AND s.viewer_email = lower(auth.jwt() ->> 'email')
  ));
