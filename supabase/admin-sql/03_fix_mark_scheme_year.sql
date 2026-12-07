-- Fix the exam year (and, optionally, subject/paper type) on one uploaded
-- marking scheme. Each upload is a single row in mark_schemes, identified
-- by id (or file_path) — get both from 01_list_recent_uploads.sql first.

-- ── 1) Preview: confirm you have the right file before changing anything ──
select id, subject, paper_type, exam_year, original_name
from public.mark_schemes
where id = '<<SCHEME_ID>>'
  and user_id = '<<USER_ID>>';
-- Check: is this the scheme you mean, and is exam_year really wrong?

-- ── 2) Fix ──────────────────────────────────────────────────────────────
begin;

update public.mark_schemes
set exam_year  = <<CORRECT_YEAR>>,       -- e.g. 2024 (an integer, no quotes); use NULL to clear it
    -- paper_type = '<<CORRECT_PAPER_TYPE>>',  -- uncomment only if the paper type is also wrong
    -- subject    = '<<CORRECT_SUBJECT>>',     -- uncomment only if the subject is also wrong
    updated_at = now()
where id = '<<SCHEME_ID>>'
  and user_id = '<<USER_ID>>';

-- Note: mark_schemes has a uniqueness rule on
-- (user_id, subject, paper_type, exam_year, original_name) — if another
-- scheme already exists with the exact combination you're changing this
-- one to, the UPDATE will fail with a unique-constraint error rather than
-- silently merging the two. That's expected; pick a different value or
-- deal with the existing duplicate first.

-- ── 3) Verify before committing ─────────────────────────────────────────
select id, subject, paper_type, exam_year
from public.mark_schemes
where id = '<<SCHEME_ID>>'
  and user_id = '<<USER_ID>>';

-- Row looks right?
commit;
-- If something looks wrong instead, run `rollback;` in place of `commit;`.
