import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { solutions } from "@/data/solutions";
import { Button } from "@/components/ui/button";

const Solutions = () => {
  return (
    <Layout>
      <SEO
        title="ICT Solutions in Kenya | Clisanco Technologies"
        description="Explore Clisanco's ICT solutions: consultancy, software development, network and CCTV installation, cloud, cybersecurity, website development and managed IT support."
        path="/solutions"
      />
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-gradient">Solutions</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nine focused practices, delivered end-to-end by one accountable Kenyan partner.
              Choose a service to explore the approach, deliverables, and outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((s) => (
              <Link
                key={s.slug}
                to={`/solutions/${s.slug}`}
                className="group rounded-xl border overflow-hidden bg-card hover:shadow-xl hover:border-primary/40 transition-all"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className={`inline-flex p-2.5 rounded-lg mb-4 ${s.color}`}>
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{s.short}</p>
                  <div className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-primary/5 p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Not sure which solution fits?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Book a free 30-minute consultation. We'll scope the work, recommend the right approach, and follow up with a written proposal within 3 working days.
            </p>
            <Button asChild size="lg">
              <Link to="/contact">Book a consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Solutions;
