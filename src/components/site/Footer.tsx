import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Facebook, Twitter, Youtube, Linkedin } from "lucide-react";

const Pinterest = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.965 1.406-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.397 2.965 7.397 6.93 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.621 0 11.988-5.367 11.988-11.987C24.005 5.367 18.638 0 12.017 0z"/>
  </svg>
);

export function Footer() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://formspree.io/f/xzdoyebg", {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      
      if (response.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  const cols = [
    { 
      title: "Product", 
      items: [
        { name: "Platform Overview", to: "/product" },
        { name: "Intelligent Features", to: "/product#features" },
        { name: "Pricing Plans", to: "/#pricing" },
        { name: "Release Notes", to: "/changelog" }
      ] 
    },
    { 
      title: "Company", 
      items: [
        { name: "About", to: "/about" },
        { name: "Docs", to: "/docs" },
        { name: "API", to: "/api" },
        { name: "Contact", to: "/contact" }
      ] 
    },
  ];

  const socials = [
    { icon: Facebook, href: "https://www.facebook.com/Sensevai/", label: "Facebook" },
    { icon: Twitter, href: "https://x.com/Sensevai", label: "Twitter" },
    { icon: Pinterest, href: "https://www.pinterest.com/Sensevai/", label: "Pinterest" },
    { icon: Youtube, href: "https://www.youtube.com/@Sensevai", label: "YouTube" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/sensevai", label: "LinkedIn" },
  ];

  return (
    <footer className="border-t border-border/50 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-6 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center -mt-8 mb-4">
              <img src="/logo.svg" alt="Sensevai Logo" className="h-24 w-auto" />
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed mb-6">
              At Sensevai, we believe industrial data should do more than exist, it should think, predict, and optimize. We created an AI-powered industrial IoT intelligence platform that helps businesses transform sensor data into real-time operational insights.
            </p>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a 
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  aria-label={s.label}
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="md:col-span-1">
              <div className="text-xs font-mono uppercase tracking-widest text-primary mb-5">{c.title}</div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {c.items.map((i) => (
                  <li key={i.name}>
                    <Link to={i.to} className="hover:text-foreground transition-colors duration-200">
                      {i.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="md:col-span-2">
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-5">Stay Updated</div>
            <p className="text-sm text-muted-foreground mb-4">Join our newsletter for the latest industrial AI insights.</p>
            {status === "success" ? (
              <div className="rounded-full bg-primary/10 border border-primary/20 px-6 py-2 text-sm text-primary animate-in fade-in slide-in-from-bottom-2 duration-300">
                Thanks for subscribing!
              </div>
            ) : (
              <form className="flex gap-2" onSubmit={handleSubmit}>
                <input type="text" name="_gotcha" className="hidden" />
                <input type="hidden" name="_subject" value="New Newsletter Subscription" />
                <input 
                  name="email"
                  type="email" 
                  required
                  placeholder="Email address" 
                  className="flex-1 min-w-0 rounded-full bg-input/40 border border-border px-4 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
                <button 
                  disabled={status === "submitting"}
                  className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {status === "submitting" ? "..." : "Subscribe"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="mt-2 text-[10px] text-red-500">Something went wrong. Please try again.</p>
            )}
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-muted-foreground gap-4">
          <div>© 2026 Sensevai. All rights reserved.</div>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-primary transition">Privacy</Link>
            <Link to="/terms" className="hover:text-primary transition">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
