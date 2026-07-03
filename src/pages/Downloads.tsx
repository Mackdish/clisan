import { FileDown } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const downloads = [
  { title: "Clisanco Company Profile 2026", description: "One-page overview of Clisanco Technologies, solutions, and sectors served.", size: "PDF · coming soon" },
  { title: "Network Installation Checklist for SMEs", description: "Practical pre-installation checklist to walk through with your provider before signing off any network project.", size: "PDF · coming soon" },
  { title: "CCTV Buyer's Guide (Kenya)", description: "Camera types, storage sizing, retention rules, and cybersecurity red flags to avoid.", size: "PDF · coming soon" },
  { title: "Data Protection Act (2019) — SME Compliance Primer", description: "The six controls small businesses should implement first to align with Kenya's DPA.", size: "PDF · coming soon" },
];

const Downloads = () => (
  <Layout>
    <SEO title="Resources & Downloads | Clisanco Technologies" description="Free downloadable resources from Clisanco Technologies — company profile, checklists, and compliance primers." path="/resources/downloads" />
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Resources & <span className="text-gradient">Downloads</span></h1>
          <p className="text-lg text-muted-foreground">Practical downloadable resources for IT leads, founders, and operations managers.</p>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-4">
          {downloads.map((d) => (
            <div key={d.title} className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 rounded-xl border bg-card">
              <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                <FileDown className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{d.title}</h3>
                <p className="text-sm text-muted-foreground">{d.description}</p>
                <div className="text-xs text-muted-foreground mt-1">{d.size}</div>
              </div>
              <Button asChild variant="outline"><Link to="/contact">Request via email</Link></Button>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground text-center mt-8">
          Downloads are provisioned by our team — request access via <Link to="/contact" className="text-primary hover:underline">Contact</Link>.
        </p>
      </div>
    </section>
  </Layout>
);

export default Downloads;
