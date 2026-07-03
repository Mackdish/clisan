import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    slug: "why-cctv-security-matters",
    title: "Why the CCTV system itself needs to be secured",
    excerpt: "An unsecured NVR is worse than no CCTV at all. Here's what to check before you sign off on any surveillance installation.",
    date: "2026-05-18",
    tag: "Cybersecurity",
  },
  {
    slug: "network-installation-mistakes",
    title: "Five network installation mistakes that quietly cost SMEs money",
    excerpt: "From unlabelled patch panels to flat networks with no VLANs, the small shortcuts add up to big bills later.",
    date: "2026-04-30",
    tag: "Network",
  },
  {
    slug: "data-protection-kenya-2019",
    title: "The Kenyan Data Protection Act (2019): a plain-English guide for SMEs",
    excerpt: "You don't need a legal team to be compliant — you need six practical controls in place. Here they are.",
    date: "2026-04-12",
    tag: "Compliance",
  },
];

const BlogPreview = () => {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">From the blog</p>
            <h2 className="text-3xl md:text-4xl font-bold">Practical insights from our engineers</h2>
          </div>
          <Link to="/blog" className="text-primary font-medium inline-flex items-center gap-1 hover:underline">
            All posts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article key={p.slug} className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow flex flex-col">
              <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">{p.tag}</div>
              <h3 className="font-semibold text-lg mb-2 line-clamp-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">{p.excerpt}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-3 border-t">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(p.date).toLocaleDateString("en-KE", { year: "numeric", month: "long", day: "numeric" })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
