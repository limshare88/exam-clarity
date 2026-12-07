# Admin SQL

One-off SQL you run by hand in the **Supabase Dashboard → SQL Editor** (or
`supabase db execute` / the `mcp__Supabase__execute_sql` tool) to fix data
that got saved wrong — the kind of thing a migration shouldn't own because
it's a correction to specific rows, not a schema change.

These are **not** migrations. Nothing in this folder runs automatically;
Supabase only auto-runs files under `supabase/migrations/`. Keep that
distinction: if you ever want a fix to apply to every environment
automatically, copy it into a timestamped file under `../migrations/`
instead.

## How an upload ends up here

Every file a user uploads becomes one row group:

- A **paper** (`public.exam_questions`) — one row per extracted question,
  all sharing the same `file_path` (`<user_id>/<timestamp>-<filename>`).
  The year shown in the Admin tab's history comes only from the
  `exam_year` column — there's no year folder in storage, so fixing this
  column is the whole fix.
- A **marking scheme** (`public.mark_schemes`) — one row per uploaded file,
  identified by its `id` or `file_path`.

So "uploaded under the wrong year" almost always means: the `exam_year`
column on the matching row(s) is wrong. Nothing needs to move in Storage.

## Workflow

1. Run **`01_list_recent_uploads.sql`** to find the `file_path` (papers) or
   `id` (mark schemes) for the upload you need to fix, and confirm its
   current (wrong) subject/paper/year and how many question rows share it.
2. Open **`02_fix_exam_question_year.sql`** or **`03_fix_mark_scheme_year.sql`**,
   fill in the placeholders marked `<<...>>`, and run the `SELECT` preview
   first — check the row count and values before touching `UPDATE`.
3. Run the `UPDATE` inside the `BEGIN; … COMMIT;` block as written. If the
   preview after the `UPDATE` doesn't look right, `ROLLBACK;` instead of
   `COMMIT;`.

Every script scopes its `WHERE` clause by `file_path` (or `id`) **and**
`user_id`, so a copy-pasted value can't accidentally touch another user's
rows — fill in both placeholders, don't drop the `user_id` filter.

## Finding a user_id

If you don't already have the `user_id`, `01_list_recent_uploads.sql`
returns it alongside each upload — it's who it belongs to, not something
you need to look up separately.
