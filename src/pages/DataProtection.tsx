import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";

const DataProtection = () => (
  <Layout>
    <SEO title="Data Protection Notice | Clisanco Technologies" description="How Clisanco Technologies aligns with Kenya's Data Protection Act (2019), including our commitments as a data controller and processor." path="/data-protection" />
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
        <h1>Data Protection Notice</h1>
        <p><em>Last updated: July 2026 · Aligned with Kenya's Data Protection Act (2019).</em></p>

        <p>
          Clisanco Technologies Limited is committed to protecting personal data — both the data
          we handle as a controller (site visitors, enquiries, training registrations) and the
          data we handle as a processor on behalf of clients we serve.
        </p>

        <h2>1. Roles</h2>
        <ul>
          <li>
            <strong>Data controller</strong> — for personal data collected through
            clisancotechnologies.org, our training registrations, and our newsletter.
          </li>
          <li>
            <strong>Data processor</strong> — for personal data our engineering and consultancy
            teams handle inside systems we build or support for institutional clients. Our
            handling in this role is governed by the underlying client contract.
          </li>
        </ul>

        <h2>2. Data-protection principles we apply</h2>
        <ul>
          <li><strong>Lawfulness, fairness, transparency</strong> — we tell you what we collect, why, and how long we keep it.</li>
          <li><strong>Purpose limitation</strong> — data collected for a stated purpose is not repurposed.</li>
          <li><strong>Data minimisation</strong> — our forms ask only for what we genuinely need to respond.</li>
          <li><strong>Accuracy</strong> — you can request correction of any inaccurate personal data we hold about you.</li>
          <li><strong>Storage limitation</strong> — enquiry data is deleted after 24 months of inactivity.</li>
          <li><strong>Integrity & confidentiality</strong> — data is encrypted in transit, protected at rest, and only accessed by authorised staff.</li>
          <li><strong>Accountability</strong> — we keep records of processing activities and review them annually.</li>
        </ul>

        <h2>3. Sub-processors</h2>
        <p>
          Site infrastructure is hosted with reputable cloud providers under enterprise-grade
          contractual protections. A current list of sub-processors is available on request from
          <a href="mailto:info@clisancotechnologies.org"> info@clisancotechnologies.org</a>.
        </p>

        <h2>4. International transfers</h2>
        <p>
          Where personal data is transferred outside Kenya, we ensure appropriate safeguards are
          in place in line with Section 48 of the Data Protection Act (2019).
        </p>

        <h2>5. Your rights</h2>
        <p>You may at any time:</p>
        <ul>
          <li>Request a copy of the personal data we hold about you.</li>
          <li>Request correction of inaccurate data.</li>
          <li>Request deletion of your data (subject to any legal retention obligations).</li>
          <li>Object to further processing.</li>
          <li>Withdraw consent (e.g. unsubscribe from our newsletter).</li>
        </ul>
        <p>
          To exercise any of these rights, email{" "}
          <a href="mailto:info@clisancotechnologies.org">info@clisancotechnologies.org</a>. We aim
          to respond within 7 working days.
        </p>

        <h2>6. Complaints</h2>
        <p>
          If you believe we've mishandled your personal data, we'd like to hear about it first —
          you can also lodge a complaint with the Office of the Data Protection Commissioner
          (ODPC) at <a href="https://www.odpc.go.ke" target="_blank" rel="noopener noreferrer">odpc.go.ke</a>.
        </p>

        <h2>7. Contact</h2>
        <p>
          Clisanco Technologies Limited · Kisumu, Kenya ·{" "}
          <a href="mailto:info@clisancotechnologies.org">info@clisancotechnologies.org</a> ·
          <strong> +254 791 491636</strong>
        </p>
      </div>
    </section>
  </Layout>
);

export default DataProtection;
