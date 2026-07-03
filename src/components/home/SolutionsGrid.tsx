import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { solutions } from "@/data/solutions";

const SolutionsGrid = () => {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Our Solutions</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            End-to-end technology delivered by <span className="text-gradient">local engineers</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From consultancy and software to networks, CCTV, cloud, and cybersecurity — one accountable partner for the whole stack.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s) => (
            <Link
              key={s.slug}
              to={`/solutions/${s.slug}`}
              className="group relative overflow-hidden rounded-xl border bg-card hover:shadow-xl hover:border-primary/40 transition-all"
            >
              <div className="p-6 flex flex-col h-full">
                <div className={`inline-flex w-fit p-3 rounded-xl mb-4 ${s.color}`}>
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{s.short}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline" size="lg">
            <Link to="/solutions">
              View all solutions <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SolutionsGrid;
