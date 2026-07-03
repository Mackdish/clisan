import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

const ProjectsPreview = () => {
  const featured = projects.slice(0, 3);
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Case studies</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Real outcomes, quantified.
            </h2>
            <p className="text-lg text-muted-foreground">
              Every case study on this site is a real Clisanco engagement with measured outcomes and named client attribution.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/projects">All case studies <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="group rounded-xl border overflow-hidden bg-card hover:shadow-xl transition-all"
            >
              <div className="aspect-video overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{p.year}</div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{p.summary}</p>
                <div className="flex gap-4">
                  {p.outcomes.slice(0, 2).map((o) => (
                    <div key={o.label}>
                      <div className="text-lg font-bold text-primary">{o.metric}</div>
                      <div className="text-xs text-muted-foreground line-clamp-1">{o.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
