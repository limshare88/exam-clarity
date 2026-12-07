/** Paper labels are shown as a clean "Paper 1" ... "Paper 7" everywhere (Upload picker,
 * Practice filter). Text read from a paper's own cover page (e.g. "Pure Mathematics P1")
 * is never shown as-is; it is only used when it clearly names a paper number. */

/** Returns "Paper N" when the text clearly names a paper number 1-7, otherwise null. */
export function cleanPaperLabel(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const m = raw.match(/\b(?:paper|p)\s*0?([1-7])\b/i);
  return m ? `Paper ${m[1]}` : null;
}

/** Same as cleanPaperLabel, but keeps a typed custom value (e.g. "Unit 3") instead of dropping it. */
export function normalizePaperLabel(raw: string | null | undefined): string | null {
  if (!raw || !raw.trim()) return null;
  return cleanPaperLabel(raw) ?? raw.trim();
}

/* ---- Pairing a question paper with its marking scheme ----
 * Labels differ between the two files ("Unit 1: ..." vs "Paper 01", "Statistics S1" vs none),
 * so both sides are reduced to module + paper number + sitting before they are compared. */

/** "Dec" before a sitting ("Dec June 2025", "Dec Specimen 2018") is Decision maths, not December. */
const DECISION_PREFIX = /\bdec\b(?=\s+(?:jan|feb|mar|may|jun|jul|oct|nov|specimen))/i;

type PaperIdentity = { module: string; number: number | null; sitting: string | null };

function paperIdentity(paperType: string | null | undefined, fileName: string | null | undefined): PaperIdentity {
  const label = paperType ?? "";
  const name = (fileName ?? "").replace(/_/g, " ");
  const both = `${name} ${label}`;
  const module = /\bstat(s|istics)?\b/i.test(both)
    ? "statistics"
    : /\bmech(anics)?\b/i.test(both)
      ? "mechanics"
      : /\bdecision\b/i.test(both) || DECISION_PREFIX.test(name)
        ? "decision"
        : "main";
  const digit =
    label.match(/\b(?:paper|unit|p)\s*0?([1-7])\b/i)?.[1] ??
    label.match(/\b(?:s|m|d|statistics|mechanics|decision)\s*0?([1-7])\b/i)?.[1] ??
    label.match(/\(([1-7])\)/)?.[1];
  const month = name.replace(DECISION_PREFIX, "").match(/\b(jan|feb|mar|may|jun|jul|oct|nov|dec)[a-z]*\b/i)?.[1];
  const sitting = /specimen/i.test(name) ? "specimen" : (month?.toLowerCase() ?? null);
  return { module, number: digit ? Number(digit) : null, sitting };
}

/** The marking scheme belonging to this question paper, or null when none clearly does.
 * Marking against another paper's scheme is worse than marking without one, so there is
 * deliberately no "closest match". */
export function findMarkScheme<
  T extends { paper_type: string | null; exam_year: number | null; original_name: string | null },
>(
  schemes: T[],
  question: { paperType: string | null | undefined; examYear: number | null | undefined; fileName: string | null | undefined },
): T | null {
  const { examYear } = question;
  if (!examYear) return null;
  const want = paperIdentity(question.paperType, question.fileName);

  const candidates = schemes
    .filter((s) => {
      // A file named for another year (e.g. "October 2022 MS" filed under 2020) is a wrong upload.
      const namedYear = s.original_name?.match(/(?<!\d)20\d\d(?!\d)/)?.[0];
      return s.exam_year === examYear && (!namedYear || Number(namedYear) === examYear);
    })
    .map((scheme) => ({ scheme, id: paperIdentity(scheme.paper_type, scheme.original_name) }))
    .filter(({ id }) => id.module === want.module && (!want.sitting || !id.sitting || id.sitting === want.sitting));

  let matches = want.number ? candidates.filter(({ id }) => id.number === want.number) : candidates;
  // Some older schemes carry no number at all ("Pure Mathematics"): that is the first paper.
  if (!matches.length && want.number === 1) matches = candidates.filter(({ id }) => id.number === null);

  const sameSitting = matches.filter(({ id }) => want.sitting && id.sitting === want.sitting);
  if (sameSitting.length) return sameSitting[0]!.scheme;
  // Sitting unknown on one side: only safe when there is a single possibility.
  return matches.length === 1 ? matches[0]!.scheme : null;
}
