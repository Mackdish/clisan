import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { projects } from "@/data/projects";
import { getIndustry } from "@/data/industries";

const Projects = () => {
  return (
    <Layout>
      <SEO
        title="Projects & Case Studies | Clisanco Technologies"
        description="Real Clisanco engagements with quantified outcomes across government, finance, education, healthcare, retail and NGO sectors in Kenya."
        path="/projects"
      />
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Projects & <span className="text-gradient">Case Studies</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every case study on this page is a real Clisanco engagement — with measured outcomes, named client attribution, and permission to publish.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((p) => {
              const ind = getIndustry(p.industry_slug);
              return (
                <Link key={p.slug} to={`/projects/${p.slug}`} className="group rounded-xl border overflow-hidden bg-card hover:shadow-xl transition-all">
                  <div className="aspect-video overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider mb-3">
                      <span className="text-primary">{p.year}</span>
                      {ind && <span className="text-muted-foreground">· {ind.title}</span>}
                    </div>
                    <h3 className="font-semibold text-xl mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-sm text-muted-foreground mb-5 line-clamp-2">{p.summary}</p>
                    <div className="grid grid-cols-3 gap-3">
                      {p.outcomes.map((o) => (
                        <div key={o.label}>
                          <div className="text-lg font-bold text-primary">{o.metric}</div>
                          <div className="text-xs text-muted-foreground line-clamp-2">{o.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
