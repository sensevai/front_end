import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const DASHBOARD_URL = "https://app.sensevai.com";

export function Header() {
  const [open, setOpen] = useState(false);
  const nav = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ] as const;
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 backdrop-blur-xl bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center">
          <img src="/logo.svg" alt="Sensevai Logo" className="h-16 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeProps={{ className: "text-foreground" }} className="hover:text-foreground transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link to="/product"
             className="inline-flex items-center rounded-full bg-cta-gradient px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition">
            Sensevai QUANTARA →
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground p-2" aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/50 bg-background/95 px-4 py-4 space-y-3">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground">{n.label}</Link>
          ))}
          <Link to="/product"
             className="inline-flex items-center rounded-full bg-cta-gradient px-5 py-2 text-sm font-medium text-primary-foreground">
            Sensevai QUANTARA →
          </Link>
        </div>
      )}
    </header>
  );
}

export { DASHBOARD_URL };
