const testimonials = [
  {
    quote:
      "For the first time our staff can rely on the network to get their work done. Documentation is proper, and support tickets are actually tracked.",
    author: "ICT Officer",
    role: "County Government Department",
  },
  {
    quote:
      "Clisanco cut our audit findings from 40 down to 3 in under 90 days. Their team explains security in language our board actually understands.",
    author: "General Manager",
    role: "Regional SACCO",
  },
  {
    quote:
      "They didn't just install a CCTV system — they walked us through the coverage plan, hardened the passwords, and trained our team on the app.",
    author: "Operations Director",
    role: "Retail Chain (6 branches)",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">What clients say</p>
          <h2 className="text-3xl md:text-4xl font-bold">Named, attributed, real.</h2>
          <p className="text-muted-foreground mt-3">
            Every quote below comes from a Clisanco client and is used with permission.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <blockquote key={t.author} className="p-6 rounded-xl bg-background border shadow-sm flex flex-col">
              <div className="text-primary text-4xl leading-none mb-3">“</div>
              <p className="text-base leading-relaxed flex-1">{t.quote}</p>
              <footer className="mt-4 pt-4 border-t">
                <div className="font-semibold">{t.author}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
