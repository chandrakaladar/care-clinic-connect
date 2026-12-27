import { useState, useEffect } from "react";
import { Link, useLocation } from "@/lib/router-compat";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Our Team", path: "/team" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Blog", path: "/blog" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-lg shadow-xs"
          : "bg-card/80 backdrop-blur-md"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <span className="flex items-center rounded-md bg-white px-2 py-0.5">
            <img
              src="/images/we-care-physiotherapy-logo.png"
              alt="We Care Physiotherapy - The Hands That Care"
              className="h-16 md:h-18 w-auto object-contain"
            />
          </span>
          <span className="hidden xl:flex flex-col leading-tight">
            <span className="font-display font-extrabold text-base uppercase tracking-wide text-primary">We Care Physiotherapy</span>
            <span className="font-semibold text-sm text-secondary">{"& Sports Clinic"}</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                location.pathname === link.path
                  ? "text-primary bg-teal-soft"
                  : "text-foreground/70 hover:text-primary hover:bg-teal-soft"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="tel:+917330833964" className="hidden md:flex">
            <Button variant="outline" size="sm" className="gap-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200">
              <Phone className="w-4 h-4" /> 073308 33964
            </Button>
          </a>
          <Link to="/contact" className="hidden md:block">
            <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-md shadow-secondary/20 hover:shadow-lg hover:shadow-secondary/30 transition-all duration-200">
              Book Appointment
            </Button>
          </Link>
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu with animation */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-card border-t">
          <nav className="container flex flex-col py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-md text-base font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-primary bg-teal-soft"
                    : "text-foreground/70 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href="tel:+917330833964" className="mt-2">
              <Button variant="outline" className="w-full gap-2 border-primary/30 text-primary">
                <Phone className="w-4 h-4" /> 073308 33964
              </Button>
            </a>
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-1">
              <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Book Appointment
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
