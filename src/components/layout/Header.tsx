import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.jpeg";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";

type NavItem =
  | { name: string; path: string; children?: undefined }
  | { name: string; path?: undefined; children: { name: string; path: string }[] };

const nav: NavItem[] = [
  { name: "Home", path: "/" },
  {
    name: "About",
    children: [
      { name: "Company", path: "/about" },
      { name: "Leadership", path: "/founders" },
      { name: "Our Process", path: "/process" },
      { name: "Careers", path: "/get-involved" },
    ],
  },
  {
    name: "Solutions",
    children: solutions.map((s) => ({ name: s.title, path: `/solutions/${s.slug}` })),
  },
  { name: "Training", path: "/programs" },
  { name: "Projects", path: "/projects" },
  {
    name: "Industries",
    children: industries.map((i) => ({ name: i.title, path: `/industries/${i.slug}` })),
  },
  {
    name: "Resources",
    children: [
      { name: "Blog", path: "/blog" },
      { name: "FAQ", path: "/faq" },
      { name: "Downloads", path: "/resources/downloads" },
    ],
  },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center shrink-0">
            <img src={logo} alt="Clisanco Technologies Limited" className="h-11 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.name)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      "text-muted-foreground hover:text-foreground hover:bg-muted",
                    )}
                  >
                    {item.name}
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  {openMenu === item.name && (
                    <div className="absolute left-0 top-full pt-2 min-w-[240px]">
                      <div className="bg-popover border rounded-lg shadow-lg py-2">
                        {item.children.map((c) => (
                          <Link
                            key={c.path}
                            to={c.path}
                            className={cn(
                              "block px-4 py-2 text-sm hover:bg-muted transition-colors",
                              isActive(c.path) && "text-primary font-medium",
                            )}
                          >
                            {c.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive(item.path)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                >
                  {item.name}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden lg:block">
            <Button asChild>
              <Link to="/contact">Request a Quote</Link>
            </Button>
          </div>

          <button
            className="lg:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <nav className="lg:hidden py-4 border-t max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              {nav.map((item) =>
                item.children ? (
                  <details key={item.name} className="group">
                    <summary className="px-4 py-3 rounded-md text-sm font-medium cursor-pointer hover:bg-muted flex items-center justify-between">
                      {item.name}
                      <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="pl-4 space-y-1 py-1">
                      {item.children.map((c) => (
                        <Link
                          key={c.path}
                          to={c.path}
                          onClick={() => setOpen(false)}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-md text-sm font-medium transition-colors",
                      isActive(item.path)
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted",
                    )}
                  >
                    {item.name}
                  </Link>
                ),
              )}
              <div className="pt-3 px-4">
                <Button asChild className="w-full">
                  <Link to="/contact" onClick={() => setOpen(false)}>Request a Quote</Link>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
