import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";

const posts = [
  { slug: "why-cctv-security-matters", title: "Why the CCTV system itself needs to be secured", excerpt: "An unsecured NVR is worse than no CCTV at all. Here's what to check before you sign off on any surveillance installation.", date: "2026-05-18", tag: "Cybersecurity" },
  { slug: "network-installation-mistakes", title: "Five network installation mistakes that quietly cost SMEs money", excerpt: "From unlabelled patch panels to flat networks with no VLANs, the small shortcuts add up to big bills later.", date: "2026-04-30", tag: "Network" },
  { slug: "data-protection-kenya-2019", title: "The Kenyan Data Protection Act (2019): a plain-English guide for SMEs", excerpt: "You don't need a legal team to be compliant — you need six practical controls in place. Here they are.", date: "2026-04-12", tag: "Compliance" },
  { slug: "cloud-vs-onprem-kenya", title: "Cloud vs on-prem in Kenya: what the real cost comparison looks like", excerpt: "The bumper-sticker answer is misleading. Here's how we actually model the trade-off for institutional clients.", date: "2026-03-22", tag: "Cloud" },
  { slug: "hiring-your-first-it-lead", title: "Hiring your first IT lead: what to look for (and what to skip)", excerpt: "A short guide for founders and operations directors making their first serious IT hire.", date: "2026-03-08", tag: "Leadership" },
  { slug: "coding-for-kids-curriculum", title: "How we designed our 'Coding for Kids' curriculum", excerpt: "Why we teach concepts before syntax, and how project-based lessons keep learners coming back.", date: "2026-02-20", tag: "Training" },
];

const Blog = () => (
  <Layout>
    <SEO title="Blog | Clisanco Technologies" description="Practical insights from Clisanco engineers on network installation, cybersecurity, cloud, compliance, and digital training in Kenya." path="/blog" />
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Insights & <span className="text-gradient">Guides</span></h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Practical writing from Clisanco engineers — no filler, no marketing fluff.
          </p>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article key={p.slug} className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow flex flex-col">
              <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">{p.tag}</div>
              <h3 className="font-semibold text-lg mb-2 line-clamp-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">{p.excerpt}</p>
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(p.date).toLocaleDateString("en-KE", { year: "numeric", month: "long", day: "numeric" })}
                </div>
                <span className="text-primary text-sm font-medium inline-flex items-center gap-1">Read <ArrowRight className="h-3.5 w-3.5" /></span>
              </div>
            </article>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-10">
          More posts coming soon. <Link to="/contact" className="text-primary hover:underline">Suggest a topic</Link>.
        </p>
      </div>
    </section>
  </Layout>
);

export default Blog;
