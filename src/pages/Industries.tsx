import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { industries } from "@/data/industries";

const Industries = () => {
  return (
    <Layout>
      <SEO
        title="Industries We Serve | Clisanco Technologies Kenya"
        description="Clisanco delivers ICT and digital services across nine key sectors in Kenya — education, healthcare, government, NGOs, SMEs, retail, manufacturing, finance and agriculture."
        path="/industries"
      />
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Industries We <span className="text-gradient">Serve</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Sector-specific expertise across Kenya — because education, healthcare, and finance don't share the same regulatory or operational reality.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((i) => (
              <Link key={i.slug} to={`/industries/${i.slug}`} className="group rounded-xl border overflow-hidden bg-card hover:shadow-xl hover:border-primary/40 transition-all">
                <div className="aspect-video overflow-hidden">
                  <img src={i.image} alt={i.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className={`inline-flex p-2.5 rounded-lg mb-4 ${i.color}`}>
                    <i.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{i.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">{i.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Industries;
