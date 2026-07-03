import { Link, useParams, Navigate } from "react-router-dom";
import { CheckCircle2, Quote } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { getProject } from "@/data/projects";
import { getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const p = slug ? getProject(slug) : undefined;
  if (!p) return <Navigate to="/projects" replace />;
  const ind = getIndustry(p.industry_slug);
  const services = p.service_slugs.map(getSolution).filter(Boolean);

  return (
    <Layout>
      <SEO
        title={`${p.title} | Clisanco Case Study`}
        description={p.summary}
        path={`/projects/${p.slug}`}
        image={p.image}
        type="article"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.title,
            description: p.summary,
            image: p.image,
            author: { "@type": "Organization", name: "Clisanco Technologies Limited" },
            datePublished: `${p.year}-01-01`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Projects", item: "/projects" },
              { "@type": "ListItem", position: 2, name: p.title, item: `/projects/${p.slug}` },
            ],
          },
        ]}
      />

      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/20">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-muted-foreground mb-6">
            <Link to="/projects" className="hover:text-primary">Projects</Link> / <span className="line-clamp-1 inline">{p.title}</span>
          </nav>
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-4">
              <span className="text-primary">{p.year}</span>
              {ind && <><span className="text-muted-foreground">·</span><Link to={`/industries/${ind.slug}`} className="text-muted-foreground hover:text-primary">{ind.title}</Link></>}
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{p.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{p.summary}</p>
            <div className="mt-6 text-sm text-muted-foreground"><strong>Client:</strong> {p.client}</div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="rounded-2xl overflow-hidden shadow-lg mb-12 aspect-video">
            <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {p.outcomes.map((o) => (
              <div key={o.label} className="p-6 rounded-xl bg-primary/5 border">
                <div className="text-3xl font-bold text-primary">{o.metric}</div>
                <div className="text-sm text-muted-foreground mt-2">{o.label}</div>
              </div>
            ))}
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mb-3">The challenge</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{p.challenge}</p>

            <h2 className="text-2xl font-bold mb-3">Our approach</h2>
            <ul className="space-y-3 mb-8">
              {p.approach.map((a) => (
                <li key={a} className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground leading-relaxed">{a}</span>
                </li>
              ))}
            </ul>

            {p.testimonial && (
              <blockquote className="my-10 p-8 rounded-2xl bg-muted/40 border-l-4 border-primary">
                <Quote className="h-8 w-8 text-primary/40 mb-3" />
                <p className="text-lg leading-relaxed italic mb-4">"{p.testimonial.quote}"</p>
                <footer className="text-sm">
                  <strong>{p.testimonial.author}</strong>, {p.testimonial.role}
                </footer>
              </blockquote>
            )}

            <h2 className="text-2xl font-bold mb-3">Services delivered</h2>
            <div className="flex flex-wrap gap-3 not-prose">
              {services.map((sv) => {
                const s = sv!;
                const Icon = s.icon;
                return (
                  <Link key={s.slug} to={`/solutions/${s.slug}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border hover:border-primary hover:text-primary transition-colors text-sm">
                    <Icon className="h-4 w-4" />
                    {s.title}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-3">Have a similar project?</h3>
            <p className="text-muted-foreground mb-6">Let's talk about what an engagement would look like for your organisation.</p>
            <Button asChild size="lg"><Link to="/contact">Start a conversation</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;
