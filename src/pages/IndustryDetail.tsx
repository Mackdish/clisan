import { Link, useParams, Navigate } from "react-router-dom";
import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { projects } from "@/data/projects";

const IndustryDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const i = slug ? getIndustry(slug) : undefined;
  if (!i) return <Navigate to="/industries" replace />;

  const solutionLinks = i.solutions.map(getSolution).filter(Boolean);
  const caseStudies = projects.filter((p) => p.industry_slug === i.slug);

  return (
    <Layout>
      <SEO
        title={`${i.title} Technology Solutions in Kenya | Clisanco`}
        description={i.short}
        path={`/industries/${i.slug}`}
        image={i.image}
      />

      <section className="relative py-16 md:py-20 bg-gradient-to-br from-primary/10 via-background to-accent/20">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-muted-foreground mb-6">
            <Link to="/industries" className="hover:text-primary">Industries</Link> / <span>{i.title}</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className={`inline-flex p-3 rounded-xl mb-5 ${i.color}`}>
                <i.icon className="h-7 w-7" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{i.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">{i.description}</p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl aspect-video">
              <img src={i.image} alt={i.title} className="w-full h-full object-cover" />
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
                  <AlertTriangle className="h-5 w-5 text-primary" /> Sector challenges we address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {i.challenges.map((c) => (
                    <li key={c} className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Recommended Clisanco services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {solutionLinks.map((sol) => {
                    const s = sol!;
                    const Icon = s.icon;
                    return (
                      <Link key={s.slug} to={`/solutions/${s.slug}`} className="flex items-center gap-3 p-3 rounded-lg border hover:border-primary/40 hover:bg-muted/50 transition-colors">
                        <div className={`p-2 rounded-md ${s.color}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">{s.title}</div>
                          <div className="text-xs text-muted-foreground line-clamp-1">{s.short}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {i.compliance && (
            <div className="mt-10 p-6 rounded-xl bg-primary/5 border border-primary/20 flex gap-4">
              <ShieldCheck className="h-6 w-6 text-primary shrink-0" />
              <div>
                <div className="font-semibold mb-1">Compliance notes</div>
                <p className="text-sm text-muted-foreground">{i.compliance}</p>
              </div>
            </div>
          )}

          {caseStudies.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6">Case studies in {i.title.toLowerCase()}</h2>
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

          <div className="mt-16 rounded-2xl bg-primary/5 p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Working in {i.title.toLowerCase()}?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Book a free consultation. We'll listen to your challenge, share what we've seen work in similar organisations, and follow up in writing.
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

export default IndustryDetail;
