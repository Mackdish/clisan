import { Search, FileText, Rocket, LifeBuoy, MessageSquare, ClipboardCheck } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: MessageSquare, title: "1. Discovery", body: "Free 30-minute call to understand your goals, constraints, and success criteria. No commitment, no jargon." },
  { icon: Search, title: "2. Assessment", body: "Where useful, a lightweight audit — site walk-through, system review, or requirements workshop — before we commit to scope." },
  { icon: FileText, title: "3. Proposal", body: "A written proposal within 3 working days: scope, deliverables, price, timeline, and clear acceptance criteria." },
  { icon: Rocket, title: "4. Delivery", body: "Structured delivery with weekly progress notes, staging environments, and named leads on both sides." },
  { icon: ClipboardCheck, title: "5. Handover", body: "Documentation, training, and a handover checklist that both teams sign off on. No 'good luck' handoffs." },
  { icon: LifeBuoy, title: "6. Support", body: "Optional managed-support plan with response-time SLAs, monthly reporting, and a named account manager." },
];

const Process = () => (
  <Layout>
    <SEO title="Our Process | Clisanco Technologies" description="How Clisanco engages with clients — from free discovery call through written proposal, delivery, handover, and ongoing support." path="/process" />
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our <span className="text-gradient">Process</span></h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            No black boxes. Here's exactly what happens after you contact us — from first call to ongoing support.
          </p>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-6">
          {steps.map((s) => (
            <div key={s.title} className="p-6 rounded-xl border bg-card">
              <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-4">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to start with discovery?</h2>
          <Button asChild size="lg" className="mt-4"><Link to="/contact">Book your call</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Process;
