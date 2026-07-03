import { Link, useParams, Navigate } from "react-router-dom";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSolution, solutions } from "@/data/solutions";
import { getIndustry } from "@/data/industries";
import { projects } from "@/data/projects";
import LeadForm from "@/components/forms/LeadForm";

const SolutionDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const s = slug ? getSolution(slug) : undefined;
  if (!s) return <Navigate to="/solutions" replace />;

  const related = solutions.filter((x) => x.slug !== s.slug).slice(0, 3);
  const industryLinks = s.industries.map(getIndustry).filter(Boolean);
  const caseStudies = projects.filter((p) => p.service_slugs.includes(s.slug)).slice(0, 2);

  return (
    <Layout>
      <SEO
        title={`${s.title} in Kenya | Clisanco Technologies`}
        description={s.short}
        path={`/solutions/${s.slug}`}
        image={s.image}
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: s.title,
          provider: { "@type": "Organization", name: "Clisanco Technologies Limited" },
          areaServed: { "@type": "Country", name: "Kenya" },
          description: s.description,
        }}
      />

      <section className="relative py-16 md:py-20 bg-gradient-to-br from-primary/10 via-background to-accent/20">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-muted-foreground mb-6">
            <Link to="/solutions" className="hover:text-primary">Solutions</Link> / <span>{s.title}</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className={`inline-flex p-3 rounded-xl mb-5 ${s.color}`}>
                <s.icon className="h-7 w-7" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{s.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">{s.description}</p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#quote">Request a Quote <ArrowRight className="ml-2 h-4 w-4" /></a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/contact">Book Consultation</Link>
                </Button>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video">
              <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" /> Why clients choose us for this
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">What's included</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {industryLinks.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6">Common in these industries</h2>
              <div className="flex flex-wrap gap-3">
                {industryLinks.map((ind) => {
                  const it = ind!;
                  const Icon = it.icon;
                  return (
                    <Link
                      key={it.slug}
                      to={`/industries/${it.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border hover:border-primary hover:text-primary transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                      {it.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {caseStudies.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6">Related case studies</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {caseStudies.map((p) => (
                  <Link key={p.slug} to={`/projects/${p.slug}`} className="group rounded-xl border overflow-hidden bg-card hover:shadow-lg transition-shadow">
                    <div className="aspect-video overflow-hidden">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold group-hover:text-primary line-clamp-2">{p.title}</h3>
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{p.summary}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="quote" className="py-16 md:py-20 bg-muted/30 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Request a quote for {s.title.toLowerCase()}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Tell us about the project. We'll come back within one business day with clarifying questions and a written proposal within 3 working days.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✔ No pushy sales calls — we scope first, quote second.</li>
                <li>✔ Fixed-price and time-and-materials both available.</li>
                <li>✔ Everything we discuss is treated as confidential.</li>
              </ul>
            </div>
            <Card>
              <CardContent className="pt-6">
                <LeadForm variant="quote" defaultServiceSlug={s.slug} />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Other Clisanco solutions</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link key={r.slug} to={`/solutions/${r.slug}`} className="group p-5 rounded-xl border bg-card hover:border-primary/40 hover:shadow-md transition-all">
                <div className={`inline-flex p-2 rounded-lg mb-3 ${r.color}`}>
                  <r.icon className="h-4 w-4" />
                </div>
                <div className="font-semibold group-hover:text-primary">{r.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SolutionDetail;
