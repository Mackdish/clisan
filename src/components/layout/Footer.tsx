import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Instagram, ShieldCheck } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { solutions } from "@/data/solutions";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center">
              <img src={logo} alt="Clisanco Technologies Limited" className="h-14 w-auto bg-white rounded-lg p-1" />
            </div>
            <p className="text-sm opacity-80 leading-relaxed max-w-md">
              Clisanco Technologies is a Kenyan digital partner delivering ICT consultancy, custom software, network and CCTV installation, cloud, cybersecurity, and digital training to institutions and enterprises.
            </p>
            <div className="space-y-2">
              <p className="text-sm font-semibold">Stay in the loop</p>
              <NewsletterForm />
            </div>
            <div className="flex items-start gap-2 text-xs opacity-70 pt-2">
              <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
              <span>
                This site is hardened with HTTPS, strict security headers, and CSRF-safe forms — because we practise what we advise clients.
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider opacity-90">Solutions</h3>
            <ul className="space-y-2">
              {solutions.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/solutions/${s.slug}`} className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/solutions" className="text-sm text-primary hover:underline">View all →</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider opacity-90">Company</h3>
            <ul className="space-y-2">
              {[
                { name: "About", path: "/about" },
                { name: "Leadership", path: "/founders" },
                { name: "Our Process", path: "/process" },
                { name: "Projects", path: "/projects" },
                { name: "Careers", path: "/get-involved" },
                { name: "Blog", path: "/blog" },
                { name: "FAQ", path: "/faq" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider opacity-90">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-primary shrink-0" />
                <span className="text-sm opacity-80">Kisumu, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a href="tel:+254791491636" className="text-sm opacity-80 hover:opacity-100">+254 791 491636</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a href="mailto:info@clisancotechnologies.org" className="text-sm opacity-80 hover:opacity-100 break-all">
                  info@clisancotechnologies.org
                </a>
              </li>
            </ul>
            <div className="flex space-x-3 mt-6">
              <a href="https://instagram.com/clisancotechnologies" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://www.linkedin.com/company/clisanco-technologies-limited" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://tiktok.com/@clisancotechnologies" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="p-2 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground transition-colors">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-70">
            © {new Date().getFullYear()} Clisanco Technologies Limited. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs opacity-70">
            <Link to="/privacy" className="hover:opacity-100">Privacy Policy</Link>
            <Link to="/terms" className="hover:opacity-100">Terms of Service</Link>
            <Link to="/data-protection" className="hover:opacity-100">Data Protection Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
