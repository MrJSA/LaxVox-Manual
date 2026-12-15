# Agent Notes

## Git

- Never mention any AI tool or assistant in commit messages, PR descriptions, trailers (no `Co-Authored-By` lines for tools) or git author/contributor settings. Commits go out under the repository owner's own identity only.
- `private/` holds the source research material and must never be committed.

## Content

- Every chapter exists in English (`web/content/en`) and German (`web/content/de`). Keep both in sync: same sections, same numbers, same tables.
- Chapter titles, short titles, summaries and categories live in `web/src/lib/chapters.ts`. Adding a chapter means adding it there plus a markdown file in both languages (and a row in both `INDEX.md` files and the README).
- Link between chapters with the file name (`[Chapter 04](04_Water_Depth.md#anchor)`); `web/src/lib/markdown.ts` rewrites it to the localized route. Anchors are the slugified heading, and differ between languages. `npm run build` fails on any broken link or anchor.
- This is health-related content. Keep the medical boundaries visible: deep bubbling (≥ 10 cm) and Exercise 18 are clinical-only, sessions stay under 10 minutes, and the AAO-HNS 4-week hoarseness rule and red flags stay in Chapter 10 and on the home page. Do not present anecdotal claims (stuttering, snoring, sulcus vocalis) as proven.
- Brand names (LAX VOX®, DoctorVox®) are only described, never imitated; the footer states the guide is independent.
