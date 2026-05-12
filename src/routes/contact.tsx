import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sensevai" },
      { name: "description", content: "Talk to the Sensevai team about deploying industrial sensor intelligence at your plant." },
    ],
  }),
  component: ContactPage,
});

const channels = [
  { icon: Mail, label: "Email", value: "support@sensevai.com" },
  { icon: Phone, label: "Phone", value: "+1 212 977 2121" },
  { icon: MapPin, label: "Headquarters", value: "1221 Wilshire Blvd, Los Angeles, CA 90017, United States" },
];

import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = recaptchaRef.current?.getValue();
    
    if (!token) {
      alert("Please complete the reCAPTCHA.");
      return;
    }

    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    formData.append("g-recaptcha-response", token);
    
    try {
      const response = await fetch("https://formspree.io/f/mvzldzjl", {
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

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <section className="relative overflow-hidden bg-hero border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-primary-foreground">
          <div className="text-xs font-mono uppercase tracking-widest text-primary-foreground/80 mb-3">Contact</div>
          <h1 className="text-4xl md:text-6xl font-bold max-w-3xl">Let's get your data working harder</h1>
          <p className="mt-5 max-w-2xl text-primary-foreground/85">Tell us about your plant, fleet or infrastructure — we'll get back within one business day with a tailored next step.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12">
        <div className="space-y-5">
          {channels.map((c) => (
            <div key={c.label} className="card-tech rounded-2xl p-6 flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-accent/30 border border-border flex items-center justify-center shrink-0">
                <c.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-primary">{c.label}</div>
                <div className="mt-1 font-display font-semibold">{c.value}</div>
              </div>
            </div>
          ))}
          <div className="card-tech rounded-2xl p-6">
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-2">Support Hours</div>
            <p className="text-sm text-muted-foreground">24/7 platform monitoring · Business support Mon–Fri 8am–8pm local time across AU, EU and US regions.</p>
          </div>
        </div>

        <div className="card-tech rounded-3xl p-8 md:p-10">
          {status === "success" ? (
            <div className="text-center py-12 space-y-4">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Message Sent!</h2>
              <p className="text-muted-foreground">Thank you for reaching out. Our team will contact you within one business day.</p>
              <button 
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm font-medium text-primary hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-bold text-center">Send us a message</h2>
              <p className="text-sm text-muted-foreground text-center mb-4">We typically respond within one business day.</p>
              <input name="name" required className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Your Name" />
              <input name="email" type="email" required className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Work Email" />
              <input name="company" className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Company" />
              <textarea name="message" required rows={5} className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-ring resize-none" placeholder="Tell us about your operation..." />
              
              <div className="flex justify-center py-2 scale-90 sm:scale-100 origin-center">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey="6LcbMOQsAAAAAGtGJSlXcK3sJMjVRKFGt6aaIuHv"
                  theme="dark"
                />
              </div>

              {status === "error" && (
                <p className="text-xs text-red-500 text-center">Something went wrong. Please try again or email us directly.</p>
              )}
              <div className="pt-2 flex justify-center">
                <button 
                  disabled={status === "submitting"}
                  type="submit" 
                  className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-6 py-3 text-sm font-medium text-primary-foreground glow disabled:opacity-50"
                >
                  {status === "submitting" ? "Sending..." : "Submit Now"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
