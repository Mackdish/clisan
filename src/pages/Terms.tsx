import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";

const Terms = () => (
  <Layout>
    <SEO title="Terms of Service | Clisanco Technologies" description="Terms of service governing use of the Clisanco Technologies website and services." path="/terms" />
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
        <h1>Terms of Service</h1>
        <p><em>Last updated: July 2026</em></p>

        <p>
          These Terms of Service ("Terms") govern your access to and use of the Clisanco
          Technologies website at clisancotechnologies.org. By using this site you agree to
          these Terms. If you do not agree, do not use the site.
        </p>

        <h2>1. Content</h2>
        <p>
          The content on this website is provided for general information about Clisanco
          Technologies Limited's services. While we take care to keep it accurate and up to date,
          we make no warranty that content is complete, error-free, or continuously available.
        </p>

        <h2>2. Service delivery</h2>
        <p>
          Any engagement to deliver a service (consultancy, installation, software, training,
          support) is governed by a separate signed proposal or contract between Clisanco and the
          client. Nothing on this website constitutes a binding offer or contractual commitment.
        </p>

        <h2>3. Intellectual property</h2>
        <p>
          The Clisanco Technologies name, logo, page content, and case-study copy are the
          property of Clisanco Technologies Limited or its licensors. You may not copy,
          redistribute, or use them commercially without written permission.
        </p>

        <h2>4. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Submit false, misleading, or malicious information through any form.</li>
          <li>Attempt to probe, scan, or compromise this website or its infrastructure.</li>
          <li>Use any automated system to scrape or copy content beyond fair public use.</li>
        </ul>

        <h2>5. Third-party links</h2>
        <p>
          Where this site links to third-party websites, we are not responsible for their
          content, availability, or privacy practices.
        </p>

        <h2>6. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by Kenyan law, Clisanco Technologies Limited is not
          liable for any indirect, incidental, or consequential loss arising from use of this
          website.
        </p>

        <h2>7. Governing law</h2>
        <p>
          These Terms are governed by the laws of Kenya. Any dispute arising under them will be
          resolved in the courts of Kenya.
        </p>

        <h2>8. Contact</h2>
        <p>
          Questions about these Terms should be sent to
          {" "}<a href="mailto:info@clisancotechnologies.org">info@clisancotechnologies.org</a>.
        </p>
      </div>
    </section>
  </Layout>
);

export default Terms;
