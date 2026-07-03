import { Link } from "react-router-dom";
import { industries } from "@/data/industries";

const IndustriesStrip = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-primary/5 to-accent/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Industries we serve</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sector-specific expertise across Kenya
          </h2>
          <p className="text-lg text-muted-foreground">
            We tailor our approach to each sector's regulatory, operational, and connectivity realities.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {industries.map((i) => (
            <Link
              key={i.slug}
              to={`/industries/${i.slug}`}
              className="group flex items-center gap-4 p-5 rounded-xl bg-background border hover:border-primary/40 hover:shadow-md transition-all"
            >
              <div className={`p-2.5 rounded-lg ${i.color}`}>
                <i.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold group-hover:text-primary transition-colors">{i.title}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesStrip;
