import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";

const Privacy = () => (
  <Layout>
    <SEO title="Privacy Policy | Clisanco Technologies" description="How Clisanco Technologies collects, uses, protects, and retains personal data submitted through this website — aligned to Kenya's Data Protection Act (2019)." path="/privacy" />
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
        <h1>Privacy Policy</h1>
        <p><em>Last updated: July 2026</em></p>
        <p>
          This Privacy Policy explains how Clisanco Technologies Limited ("Clisanco", "we", "us")
          collects, uses, and safeguards personal data submitted through
          <strong> clisancotechnologies.org</strong> and related services. This policy is
          maintained by Clisanco and is aligned with Kenya's Data Protection Act (2019).
        </p>

        <h2>1. Data we collect</h2>
        <ul>
          <li><strong>Contact form data</strong> — name, email, phone, organization, and message content.</li>
          <li><strong>Quote and consultation requests</strong> — the same fields above plus the service or program of interest.</li>
          <li><strong>Newsletter subscriptions</strong> — email address only.</li>
          <li><strong>Technical data</strong> — IP address and browser user-agent (used for security and abuse prevention only).</li>
        </ul>

        <h2>2. How we use it</h2>
        <ul>
          <li>To respond to your enquiry, quote request, or consultation booking.</li>
          <li>To send you the newsletter you signed up for (with a one-click unsubscribe in every email).</li>
          <li>To improve our services and detect abuse of the site.</li>
        </ul>
        <p>
          We do not sell your personal data. We do not share it with third-party marketers. We do not
          use it to build advertising profiles.
        </p>

        <h2>3. Lawful basis</h2>
        <p>
          We process your data on the basis of your consent (given when you submit a form) or our
          legitimate interest in responding to your enquiry.
        </p>

        <h2>4. Retention</h2>
        <p>
          Enquiries are retained for up to 24 months from the last interaction. Newsletter
          subscriptions are retained until you unsubscribe. Anonymised technical logs are retained
          for up to 90 days.
        </p>

        <h2>5. Your rights</h2>
        <p>
          Under Kenya's Data Protection Act (2019), you may request access to, correction of, or
          deletion of your personal data. To exercise these rights, email
          {" "}<a href="mailto:info@clisancotechnologies.org">info@clisancotechnologies.org</a>.
          We aim to respond within 7 working days.
        </p>

        <h2>6. Security</h2>
        <p>
          This site is served over HTTPS. Form submissions are stored in an access-controlled
          database with row-level security. Only authorised Clisanco staff can view submissions,
          and access is reviewed quarterly.
        </p>

        <h2>7. Cookies</h2>
        <p>
          This site uses only strictly-necessary cookies required for basic functionality. We do
          not currently use tracking or advertising cookies. If we introduce analytics cookies in
          the future, we will update this policy and provide an opt-in banner.
        </p>

        <h2>8. Contact</h2>
        <p>
          For any question about this Privacy Policy, contact us at{" "}
          <a href="mailto:info@clisancotechnologies.org">info@clisancotechnologies.org</a> or call
          <strong> +254 791 491636</strong>.
        </p>
      </div>
    </section>
  </Layout>
);

export default Privacy;
