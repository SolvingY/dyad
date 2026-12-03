# Questions for the attorney: Dyad privacy policy and terms

The privacy policy (`src/routes/privacy.tsx`, served at `/privacy`) and terms of service
(`src/routes/terms.tsx`, served at `/terms`) are drafts. A developer filled in only what the
code shows: what data Dyad stores, which providers receive it, and how the features work.
Every legal or business decision is left as a visible marker, `[Attorney Qn: ...]`, where
`n` is the question number below. Replace each marker with the attorney's answer and
remove it. The pages are not final until no marker is left.

Search for markers: `grep -n "Attorney Q" src/routes/privacy.tsx src/routes/terms.tsx`

## Facts the drafts rely on (from the code)

- **Who uses it:** people who sign up with email and password, a one-time email link,
  Google, or GitHub. New accounts start pending until an administrator approves them.
- **Health data:** if a person connects an Oura ring, Dyad requests Oura's `daily`,
  `heartrate` and `workout` permissions and stores daily readiness, sleep and activity
  scores and Oura's full daily records, heart-rate readings, workouts, and Oura's access
  tokens.
- **Other data:** messages between the person and their agent, check-in answers (energy
  rating, optional note), reminder settings, in-app notifications, agent call telemetry
  (model, tokens, timing, errors; not content), outside-agent connections and request
  counts.
- **Providers that receive data:**
  - Supabase: database, sign-in and backend functions, used through Lovable Cloud.
  - Lovable: hosts the website, records page views and errors, and is the gateway used
    for voice.
  - Anthropic (Claude): writes the agent's replies, greetings and check-ins. It receives
    up to the last 20 messages, the day's Oura scores and the agent's own daily vitals.
  - A hosted model, when configured, is tried before Claude and receives the same
    information (see Q5).
  - Google: text-to-speech for replies when voice is on, and the Outfit web font.
  - Oura, Google and GitHub, as sign-in or data sources the person chooses.
  - Outside AI agents the person connects can read vitals, heart rate, workouts and the
    conversation, and can post messages, up to 20 requests per hour.
- **Payments:** the code has no paid plans or billing.

## Questions

1. **Operator.** What is the legal name of the entity that operates Dyad, as it should
   appear in both documents?
2. **Contact.** Which email address (and, if needed, postal address) should receive
   privacy requests and legal notices?
3. **Effective date.** What "Last updated" date should each document show, and how should
   later changes be dated and announced?
4. **Retention.** How long should each kind of data be kept after an account is deleted:
   account details, Oura data and tokens, messages and check-ins, telemetry, and provider
   logs?
5. **AI providers and training.** Which provider hosts the custom model, if one is in
   use, and should it be named? Is any Dyad data used to train or fine-tune a model, and
   what must the policy say either way?
6. **Health data laws.** Which consumer health data laws apply (for example state laws
   such as Washington's My Health My Data Act, and the FTC Health Breach Notification
   Rule)? Is separate consent or a separate consumer health data notice required before
   connecting Oura? Does HIPAA apply in any situation?
7. **Minimum age.** What minimum age should Dyad require, and how should sign-up confirm
   it?
8. **EEA and UK.** Will Dyad serve people in the EEA, UK or Switzerland? If yes, which
   legal bases and transfer safeguards should the policy state; if no, should Sections 4
   and 10 be removed?
9. **California.** Is the "we do not sell or share" statement accurate given page-view
   recording by the host and the AI providers listed, and are any other state privacy
   notices needed?
10. **Analytics consent.** Does recording page views and errors need a banner, consent or
    opt-out, or is notice in the policy enough?
11. **Rights requests.** How should requests to access, export, correct and delete data be
    verified, and what response time should the policy promise? Is deletion by email
    request acceptable, or must it be available in the app?
12. **Governing law and venue.** Which state's law governs the terms, and where should
    disputes be heard?
13. **Fees.** Is the "currently free" statement right, and what notice is required before
    any paid plan starts?
14. **Liability and disputes.** Are the liability cap, indemnity and informal-resolution
    clause appropriate? Should the terms add arbitration or a class-action waiver?
15. **Medical statements.** Is the "not a medical device" and "not medical advice" wording
    sufficient for a product that shows readiness scores and sends wellness check-ins?
16. **AI output.** Is the disclaimer for AI-written messages and check-ins, and for
    messages posted by outside agents a person connects, sufficient?
17. **Commitments.** Should the documents promise "no advertising use" and "no sale" of
    personal and health data as written?
18. **Account approval.** What should the terms say about pending accounts, refusing
    approval, and suspending access?
19. **Security description.** What security measures may the policy describe, and how
    specifically?
20. **Acceptance.** How should people accept the terms and policy at sign-up (for
    example a checkbox or a notice next to the sign-up button), and should acceptance be
    recorded?
