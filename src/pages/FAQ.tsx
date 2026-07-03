import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";

const categories = Array.from(new Set(faqs.map((f) => f.category)));

const FAQ = () => (
  <Layout>
    <SEO
      title="FAQ | Clisanco Technologies"
      description="Answers to the most common questions about Clisanco's ICT solutions, training programs, support, and data-privacy practices."
      path="/faq"
      schema={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }}
    />
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked <span className="text-gradient">Questions</span></h1>
          <p className="text-lg text-muted-foreground">Can't find your answer? <a href="/contact" className="text-primary underline">Get in touch</a>.</p>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        {categories.map((cat) => (
          <div key={cat} className="mb-10">
            <h2 className="text-xl font-bold mb-4 text-primary">{cat}</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.filter((f) => f.category === cat).map((f, idx) => (
                <AccordionItem key={idx} value={`${cat}-${idx}`}>
                  <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">{f.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  </Layout>
);

export default FAQ;
