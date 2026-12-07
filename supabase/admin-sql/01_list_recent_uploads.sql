-- List recent uploads so you can find the file_path / id and the current
-- (possibly wrong) subject, paper type and exam year before fixing anything.
-- Read-only — safe to run as-is.

-- ── Papers (question sets) ──────────────────────────────────────────────
-- One row per uploaded file, with how many extracted questions share it.
select
  file_path,
  user_id,
  subject,
  paper_type,
  exam_year,
  count(*)                                   as question_count,
  max(metadata ->> 'original_name')          as original_name,
  min(created_at)                            as uploaded_at
from public.exam_questions
where file_path is not null
group by file_path, user_id, subject, paper_type, exam_year
order by uploaded_at desc
limit 50;

-- ── Marking schemes ─────────────────────────────────────────────────────
select
  id,
  file_path,
  user_id,
  subject,
  paper_type,
  exam_year,
  original_name,
  created_at as uploaded_at
from public.mark_schemes
order by created_at desc
limit 50;
