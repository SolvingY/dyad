import { createFileRoute } from "@tanstack/react-router";
import { BrandLogo } from "@/components/dyad/brand-logo";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Dyad" },
      {
        name: "description",
        content: "Privacy Policy for Dyad, shared vitals for a human and their AI agent.",
      },
      { property: "og:title", content: "Privacy Policy — Dyad" },
      {
        property: "og:description",
        content: "Privacy Policy for Dyad, shared vitals for a human and their AI agent.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://dyadai.me/og-image.jpg" },
      { name: "twitter:image", content: "https://dyadai.me/og-image.jpg" },
    ],
  }),
  component: PrivacyPage,
});

// Draft pending legal review. The data and providers named here are taken from the
// code (database tables, edge functions, /api/speak, the Oura scopes). Each bracketed
// "Attorney Qn" marker is a legal or business decision that a developer must not make;
// n matches the numbered question in docs/legal/attorney-questions.md. Remove a marker
// only with the answer the attorney gives to that question.

/** The public privacy policy page at /privacy. */
function PrivacyPage() {
  return (
    <div className="dyad-ambient relative min-h-screen overflow-hidden">
      <main
        id="main-content"
        className="relative mx-auto w-full max-w-3xl px-6 pb-24 pt-10 md:pt-14"
      >
        <header className="flex flex-col gap-2">
          <BrandLogo className="h-10" />
          <h1 className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Privacy Policy
          </h1>
        </header>

        <article className="legal-prose mt-12">
          <p className="text-xs text-muted-foreground">
            Last updated: [Attorney Q3: effective date]
          </p>

          <h2>1. Overview</h2>
          <p>
            This Privacy Policy describes how [Attorney Q1: operator&rsquo;s legal
            name] (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) collects,
            uses, and shares information when you use Dyad (&ldquo;the
            Service&rdquo;). Dyad shows data from your Oura ring next to telemetry
            from your AI agent, and lets that agent, and any outside AI agents you
            connect, read that data, check in with you, and message you. By using
            the Service, you agree to the practices described in this policy.
          </p>

          <h2>2. Information We Collect</h2>
          <h3>Information you provide</h3>
          <ul>
            <li><strong>Account information.</strong> Your email address and password when you create an account with email, or a one-time sign-in link sent to your email. If you sign in with Google or GitHub, we receive the name, email address, and profile picture link that service shares. We also keep a display name.</li>
            <li><strong>Messages and check-ins.</strong> The messages you and your agent exchange in Dyad, your answers to check-ins (including an energy rating and an optional note), and your reminder settings (how often, quiet hours, and thresholds).</li>
            <li><strong>Support communications.</strong> Information you send us when contacting support or providing feedback.</li>
          </ul>
          <h3>Information you connect or sync</h3>
          <ul>
            <li><strong>Oura ring data.</strong> If you connect Oura, we ask Oura for the &ldquo;daily&rdquo;, &ldquo;heartrate&rdquo;, and &ldquo;workout&rdquo; permissions. We then store your daily readiness, sleep, and activity scores and the full daily records Oura provides for them; sleep time and naps; steps and calories; resting and average heart rate; heart rate variability; respiratory rate; body temperature deviation; individual heart-rate readings; and your workouts (type, intensity, calories, and start and end times). We also store the access tokens Oura issues, so we can keep syncing.</li>
            <li><strong>Agent telemetry.</strong> For each AI call your agent makes: the model used, token counts, response time, retries, status, and errors. We also record whether our backend functions succeed or fail and how long they take, without the content of requests or replies.</li>
            <li><strong>Outside agents you connect.</strong> The agent&rsquo;s name and connection details, and a count of its recent requests (used to enforce the hourly limit). For agents connected with an API key, we keep only a one-way hash and a short prefix of the key.</li>
            <li><strong>Account status.</strong> New accounts wait for approval. We record whether your account is pending, approved, or declined, and when it was reviewed.</li>
          </ul>
          <h3>Information collected automatically</h3>
          <ul>
            <li><strong>Page views and errors.</strong> Our website host records which pages are viewed and any errors the app reports.</li>
            <li><strong>Device and log data.</strong> IP address, browser type, and request logs kept by our hosting and database providers.</li>
            <li><strong>Browser storage.</strong> Your sign-in session is kept in your browser&rsquo;s storage so you stay signed in. See Section 7.</li>
          </ul>

          <h2>3. How We Use Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Show your dashboard, including your Oura data, your agent&rsquo;s vitals, and readiness views;</li>
            <li>Write your agent&rsquo;s replies, daily greeting, and check-ins. To do this we send an AI model your recent messages (up to the last 20), today&rsquo;s Oura summary, and your agent&rsquo;s vitals for the day (see Section 5);</li>
            <li>Read your agent&rsquo;s replies aloud when you turn voice on;</li>
            <li>Send you in-app reminders and notifications you set up;</li>
            <li>Create and manage your account, sign you in, and approve access;</li>
            <li>Keep the Service secure and working, including limiting how often connected agents can make requests;</li>
            <li>Send you account emails, such as sign-in links and password resets;</li>
            <li>Comply with legal obligations and enforce our Terms of Service.</li>
          </ul>
          <p>
            [Attorney Q17: confirm these commitments] We do not use your health or
            vitals data for advertising, and we do not sell your personal
            information. [Attorney Q5: state whether Dyad data is used to train or
            fine-tune any AI model.]
          </p>

          <h2>4. Legal Bases for Processing (EEA/UK)</h2>
          <p>
            [Attorney Q8: keep this section only if Dyad will serve people in the
            EEA or UK.] If you are located in the EEA or UK, we process your
            personal data on the following legal bases: performance of a contract
            (to provide the Service you signed up for); legitimate interests (to
            secure and improve the Service, provided these are not overridden by
            your rights); consent (where required); and legal obligation (where
            processing is required by law).
          </p>

          <h2>5. How We Share Information</h2>
          <p>We share information only in these circumstances:</p>
          <ul>
            <li>
              <strong>Service providers.</strong> These providers help us run the
              Service:
              <ul>
                <li><strong>Supabase</strong> stores our database, handles sign-in, and runs our backend functions. We use it through Lovable Cloud.</li>
                <li><strong>Lovable</strong> hosts the website, records page views and errors, and provides the gateway we use for voice.</li>
                <li><strong>Anthropic</strong> (Claude) writes your agent&rsquo;s replies, greetings, and check-ins, and receives the messages and vitals described in Section 3.</li>
                <li><strong>[Attorney Q5: name of the hosted model provider, if one is in use]</strong> When configured, this model is tried before Claude and receives the same information.</li>
                <li><strong>Google</strong> turns a reply into speech when voice is on (it receives the text being read aloud), and serves the Outfit font our pages use (your browser sends Google your IP address when it loads the font).</li>
              </ul>
            </li>
            <li><strong>Integrations you enable.</strong> When you connect Oura, we fetch your data from Oura. When you sign in with Google or GitHub, that service confirms who you are. When you connect an outside AI agent, it can read your Oura vitals, heart rate, workouts, and your Dyad conversation, and it can post messages and check-ins and report its own calls, up to 20 requests per hour. You can disconnect an outside agent at any time on the Agent page.</li>
            <li><strong>Legal requirements.</strong> Where required by law, legal process, or to protect the rights, property, or safety of us, our users, or the public.</li>
            <li><strong>Business transfers.</strong> In connection with a merger, acquisition, or sale of assets, with notice to you where required by law.</li>
          </ul>
          <p>
            [Attorney Q17] We do not sell personal information, and we do not
            share health data for third-party advertising.
          </p>

          <h2>6. Data Retention</h2>
          <p>
            We keep personal information for as long as your account is active or
            as needed to provide the Service. When you delete your account, we
            delete or de-identify your personal information within [Attorney Q4:
            retention period], except where we must retain it for legal, security,
            or legitimate business purposes, in which case it is retained only for
            that purpose.
          </p>

          <h2>7. Cookies, Browser Storage, and Tracking</h2>
          <p>
            Dyad keeps your sign-in session in your browser&rsquo;s storage. Our
            website host records page views and errors, and our pages load a font
            from Google Fonts. We do not use advertising cookies. [Attorney Q10:
            whether page-view recording needs notice or consent beyond this
            section.] Blocking browser storage will sign you out and may prevent
            parts of the Service from working.
          </p>

          <h2>8. Your Rights and Choices</h2>
          <p>
            Depending on your location, you may have some or all of the following
            rights over your personal information:
          </p>
          <ul>
            <li>Access a copy of the personal information we hold about you;</li>
            <li>Correct inaccurate information;</li>
            <li>Delete your account and personal information;</li>
            <li>Export your data in a portable, machine-readable format;</li>
            <li>Object to or restrict certain processing, or withdraw consent where processing is based on consent;</li>
            <li>Lodge a complaint with your local data protection authority.</li>
          </ul>
          <p>
            [Attorney Q9: confirm the California statement.] California residents
            have the right to know what personal information is collected, and the
            right to delete and correct personal information, as described in the
            CCPA/CPRA as amended. We do not sell or share personal information as
            defined by those laws.
          </p>
          <p>
            You can disconnect an outside agent yourself on the Agent page. To
            exercise any other right, including deleting your Oura data or your
            account, contact us at [Attorney Q2: contact email]. [Attorney Q11:
            response time and verification steps.] We will not discriminate
            against you for exercising your rights.
          </p>

          <h2>9. Security</h2>
          <p>
            [Attorney Q19: confirm this description.] We use safeguards to protect
            your information, including encryption in transit (TLS), access
            controls, and row-level security in our database. No method of
            transmission or storage is completely secure, and we cannot guarantee
            absolute security. Please use a strong, unique password and keep your
            credentials confidential.
          </p>

          <h2>10. International Transfers</h2>
          <p>
            Your information may be processed in countries other than your own,
            including the United States, where data protection laws may differ.
            [Attorney Q8: the safeguard relied on for transfers from the EEA, UK,
            or Switzerland, if this applies.]
          </p>

          <h2>11. Children&rsquo;s Privacy</h2>
          <p>
            The Service is not directed to children under [Attorney Q7: minimum
            age], and we do not knowingly collect personal information from them.
            If you believe a minor has provided us personal information, contact
            us at [Attorney Q2: contact email] and we will delete it.
          </p>

          <h2>12. Health Data</h2>
          <p>
            Health and vitals data is sensitive. We use it only to provide the
            features described above; we do not use it for advertising or sell
            it. You choose whether to connect Oura. To have your synced Oura data
            deleted, contact us at [Attorney Q2: contact email]. [Attorney Q6:
            consent and notice required under consumer health data laws.]
          </p>

          <h2>13. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The
            &ldquo;Last updated&rdquo; date above shows the current version. Material
            changes will be communicated through the Service or by other
            reasonable means before they take effect.
          </p>

          <h2>14. Contact</h2>
          <p>
            Questions about this Privacy Policy or our data practices? Contact us
            at [Attorney Q2: contact email].
          </p>
        </article>

        <footer className="mt-16 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <a href="/terms" className="transition-colors hover:text-foreground">
            Terms
          </a>
          <span aria-hidden="true" className="size-1 rounded-full bg-glass-line-luminous" />
          <a href="/privacy" className="transition-colors hover:text-foreground">
            Privacy
          </a>
          <span aria-hidden="true" className="size-1 rounded-full bg-glass-line-luminous" />
          <a href="/" className="transition-colors hover:text-foreground">
            Dashboard
          </a>
        </footer>
      </main>
    </div>
  );
}
