import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Linkedin, Instagram, MessageCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LeadForm from "@/components/forms/LeadForm";

const contactInfo = [
  { icon: MapPin, title: "Visit us", details: ["Kisumu, Kenya"] },
  { icon: Phone, title: "Call us", details: ["+254 791 491636"] },
  { icon: Mail, title: "Email us", details: ["info@clisancotechnologies.org"] },
  { icon: Clock, title: "Working hours", details: ["Mon – Fri: 8:00 AM – 6:00 PM", "Sat: 9:00 AM – 2:00 PM"] },
];

const Contact = () => {
  const [tab, setTab] = useState<"contact" | "quote" | "consultation">("contact");

  return (
    <Layout>
      <SEO
        title="Contact Us | Clisanco Technologies"
        description="Talk to Clisanco Technologies — book a free consultation, request a written quote, or send us a message. Kisumu, Kenya."
        path="/contact"
        schema={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Clisanco Technologies Limited",
          telephone: "+254791491636",
          email: "info@clisancotechnologies.org",
          address: { "@type": "PostalAddress", addressLocality: "Kisumu", addressCountry: "KE" },
          openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
        }}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Book a free 30-minute consultation, request a written quote, or send us a general enquiry — whichever fits.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Reach the right team</CardTitle>
                <CardDescription>Choose the type of request and we'll route it to the right person.</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="contact">General</TabsTrigger>
                    <TabsTrigger value="quote">Quote</TabsTrigger>
                    <TabsTrigger value="consultation">Consultation</TabsTrigger>
                  </TabsList>
                  <TabsContent value="contact" className="pt-6">
                    <LeadForm variant="contact" />
                  </TabsContent>
                  <TabsContent value="quote" className="pt-6">
                    <LeadForm variant="quote" />
                  </TabsContent>
                  <TabsContent value="consultation" className="pt-6">
                    <LeadForm variant="consultation" />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                {contactInfo.map((info) => (
                  <div key={info.title} className="bg-muted/50 rounded-xl p-5">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary/10 text-primary mb-3">
                      <info.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold mb-1">{info.title}</h3>
                    {info.details.map((d, i) => (
                      <p key={i} className="text-sm text-muted-foreground">{d}</p>
                    ))}
                  </div>
                ))}
              </div>

              <a href="https://wa.me/254791491636" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-5 rounded-xl bg-green-50 border border-green-200 hover:bg-green-100 transition-colors">
                <MessageCircle className="h-6 w-6 text-green-600" />
                <div className="flex-1">
                  <div className="font-semibold text-green-900">Chat on WhatsApp</div>
                  <div className="text-sm text-green-700">Fastest response during business hours</div>
                </div>
              </a>

              <div className="bg-muted/50 rounded-xl p-5">
                <h3 className="font-semibold mb-3">Follow us</h3>
                <div className="flex gap-3">
                  <a href="https://instagram.com/clisancotechnologies" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-3 rounded-full bg-background hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm">
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a href="https://www.linkedin.com/company/clisanco-technologies-limited" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 rounded-full bg-background hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="bg-muted/50 rounded-xl overflow-hidden h-48">
                <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/20 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-10 w-10 text-primary mx-auto mb-2" />
                    <p className="text-muted-foreground">Kisumu, Kenya</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
