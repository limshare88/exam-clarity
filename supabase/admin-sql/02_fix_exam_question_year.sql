-- Fix the exam year (and, optionally, subject/paper type) on every question
-- that came from one uploaded paper. A paper is every exam_questions row
-- sharing the same file_path, so fixing it here fixes it everywhere it
-- shows up (Practice tab, Admin history grouping, etc).
--
-- Get file_path and user_id from 01_list_recent_uploads.sql first.

-- ── 1) Preview: confirm you have the right file before changing anything ──
select id, subject, paper_type, exam_year, metadata ->> 'original_name' as original_name
from public.exam_questions
where file_path = '<<FILE_PATH>>'
  and user_id = '<<USER_ID>>';
-- Check: is this the paper you mean, and is exam_year really wrong?

-- ── 2) Fix ──────────────────────────────────────────────────────────────
begin;

update public.exam_questions
set exam_year  = <<CORRECT_YEAR>>,       -- e.g. 2024 (an integer, no quotes); use NULL to clear it
    -- paper_type = '<<CORRECT_PAPER_TYPE>>',  -- uncomment only if the paper type is also wrong
    -- subject    = '<<CORRECT_SUBJECT>>',     -- uncomment only if the subject is also wrong
    updated_at = now()
where file_path = '<<FILE_PATH>>'
  and user_id = '<<USER_ID>>';

-- ── 3) Verify before committing ─────────────────────────────────────────
select id, subject, paper_type, exam_year
from public.exam_questions
where file_path = '<<FILE_PATH>>'
  and user_id = '<<USER_ID>>';

-- Row count and values above look right?
commit;
-- If something looks wrong instead, run `rollback;` in place of `commit;`.
