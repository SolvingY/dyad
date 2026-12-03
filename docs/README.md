# Docs

Where each kind of note lives. Add a line here when you add a doc.

**Every change leaves a record.** How to write it, for Claude, Lovable and people alike:
[operations/change-records.md](operations/change-records.md).

| Folder | What goes in it |
| --- | --- |
| `operations/` | Runbooks (SOPs): how to do a task safely, step by step. Template: `operations/_TEMPLATE.md`. |
| `decisions/` | One short dated note per decision: Decision, Why, Not doing, Where. Template: `decisions/_TEMPLATE.md`. |
| `changes/` | One change record per request: Why, What changed, How it works, How to check it, Deploy steps, Rollback, Open items. Template: `changes/_TEMPLATE.md`. |

## Project docs

- [Build brief](build-brief.md): the original brief the app was built from (moved here from the README).
- [Attorney questions](legal/attorney-questions.md): the open legal decisions in the privacy policy and terms, numbered to match the `[Attorney Qn]` markers on those pages.

## Operations

- [Change records](operations/change-records.md): the one writing standard for every change (plan, code comments, change record, decision note, commit, PR). Start here before changing anything.

## Decisions

See [decisions/](decisions/README.md).

## Change records (newest first)

- [Privacy and terms drafts](changes/2026-12-03-privacy-terms-facts.md): the pages describe the data and providers the code uses, open legal decisions are numbered for an attorney.
- [WCAG 2.1 AA on public pages](changes/2026-11-02-wcag-21-aa-public-pages.md): skip link, landmarks and headings, labelled and announced sign-in forms, a pause control for the landing motion.
- [Solving Y? repo standard](changes/2026-10-28-repo-standard.md): change records, simple scope, no Claude attribution, no Lovable branding.
