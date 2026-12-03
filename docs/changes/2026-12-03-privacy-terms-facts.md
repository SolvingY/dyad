# Privacy and terms drafts describe what Dyad actually does

- **Date:** 2026-12-03
- **Author:** Claude Code
- **Request:** "Okay let's fix the issues based on severity." For Dyad: fill the privacy policy and terms with facts that can be checked in the code, mark every legal decision for an attorney, and write the attorney's questions as a file.
- **Branch / PR:** `legal/privacy-terms-facts` / see the draft PR opened from this branch
- **Status:** Built, not merged.
- **Decision notes:** None.

## Why

`/privacy` and `/terms` still showed template placeholders and generic text that did not match the app: for example, a mention of payment processing, and in-app deletion of synced data. Dyad stores Oura health data, so the pages need to say what is actually collected and who receives it, and an attorney needs a clear list of what is left to decide.

## What changed

- **App:** `src/routes/privacy.tsx`:
  - Lists the data the code stores: account details (email and password, one-time email link, or Google or GitHub profile), messages and check-ins, reminder settings, Oura data under the `daily`, `heartrate` and `workout` permissions, agent call telemetry, outside-agent connections, and account approval status.
  - Names the providers that receive data and what each receives: Supabase (through Lovable Cloud), Lovable, Anthropic, a hosted model when configured, Google (voice and web font), Oura, Google and GitHub sign-in, and outside agents (what they can read and the 20 requests per hour limit).
  - Explains what is sent to the AI model (up to the last 20 messages, the day's Oura scores, the agent's daily vitals) and that voice reads replies aloud only when it is on.
  - Removes statements the app does not support: payment processing, and deleting synced data from account settings (deletion is now by request). Removes unverified claims about encryption at rest and transfer safeguards, which are now attorney questions.
  - Replaces the old placeholders with numbered `[Attorney Qn: ...]` markers.
- **App:** `src/routes/terms.tsx`: describes the service as it is built (Oura, AI-written messages and check-ins, outside agents, accounts that start pending until approved), states that no paid plans exist yet (marked for the attorney), and replaces the old placeholders with numbered markers.
- **Docs:** `docs/legal/attorney-questions.md`: the facts the drafts rely on and 20 numbered questions. Each marker on the pages points to one of them.
- **Docs and rules:** this record, and its line and the legal questions' line in `docs/README.md`.

## How it works

1. A visitor opens `/privacy` or `/terms` and reads the draft text. Any decision still open shows as a bracketed `Attorney Qn` marker.
2. The attorney answers the questions in `docs/legal/attorney-questions.md`. A developer replaces each marker with the answer.

## How to check it

1. Run the app and open `/privacy` and `/terms`. No `[COMPANY NAME]`, `[CONTACT EMAIL]`, `[DATE]`, `[JURISDICTION]` or `[VENUE]` placeholders remain. Every open item reads `[Attorney Qn: ...]`.
2. `grep -on "Attorney Q[0-9]*" src/routes/privacy.tsx src/routes/terms.tsx`: every number from 1 to 19 appears and matches a question in `docs/legal/attorney-questions.md` (question 20 is about sign-up and is not a marker on the pages).

**Checks run:**
- `bunx vitest run`: 14 passed.
- `bun run build`: succeeded.
- Dev server on 127.0.0.1: `/privacy` and `/terms` return 200 and show the new text and markers; stopped afterwards.
- `tsc --noEmit`: no new errors (two existing errors in `src/test/docsFormat.test.ts`).
- Prettier already reported both page files as unformatted before this change; they were not reformatted, to keep the diff readable.
- Not checked: the pages in a phone-sized browser.

## Deploy steps

1. The attorney answers `docs/legal/attorney-questions.md`, and a developer replaces every marker. Do not publish the pages with markers still in them.
2. Merge, check `/privacy` and `/terms` in the Lovable preview, then publish.

## Rollback

Revert the merge commit. The pages go back to the earlier text.

## Open items

- The attorney's answers to the 20 questions.
- Question 11 may lead to in-app deletion and export, which would be a separate change.
- Question 20 may lead to an acceptance step at sign-up, which would be a separate change.
