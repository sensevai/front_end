import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sensevai" },
      { name: "description", content: "Sensevai is the industrial intelligence platform built by reliability engineers and AI researchers." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: "/Operator-First icon.svg", title: "Operator-First", desc: "We build for the people on the plant floor — tools that earn trust before they automate." },
  { icon: "/Engineered Honesty icon.svg", title: "Engineered Honesty", desc: "Every prediction ships with a confidence score and a traceable lineage. No black boxes." },
  { icon: "/Long Partnerships icon.svg", title: "Long Partnerships", desc: "We measure success in years of uptime gained, not in seats sold." },
  { icon: "/Industrial Grade icon.svg", title: "Industrial Grade", desc: "Built to survive the realities of factories, fleets and field assets — not just the demo room." },
];

const stats = [
  { v: "12B+", l: "Sensor events / day" },
  { v: "120+", l: "Plants connected" },
  { v: "38%", l: "Avg. downtime reduction" },
  { v: "99.99%", l: "Platform uptime SLA" },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <section className="relative overflow-hidden bg-hero border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-primary-foreground">
          <div className="text-xs font-mono uppercase tracking-widest text-primary-foreground/80 mb-3">About Sensevai</div>
          <h1 className="text-4xl md:text-6xl font-bold max-w-3xl">We're building the intelligence layer for industry</h1>
          <p className="mt-5 max-w-2xl text-primary-foreground/85">Founded by reliability engineers and AI researchers, Sensevai unifies sensor connectivity, real-time analytics and predictive AI in a single industrial-grade platform.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.l} className="card-tech rounded-2xl p-6 text-center">
            <div className="text-4xl font-display font-bold text-primary">{s.v}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </section>

      <section className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">Our Mission</div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">Turn industrial signals into decisions that move the business</h2>
            <p className="mt-5 text-muted-foreground">Industry runs on sensors — but most of that data dies in historians. Sensevai exists to surface the few signals that matter, in time for a human or a system to act on them.</p>
            <div className="mt-10 p-8 rounded-3xl bg-card border border-border shadow-xl">
              <div className="text-xs font-mono uppercase tracking-widest text-primary mb-6">Our Leadership</div>
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 rounded-2xl overflow-hidden border border-border flex items-center justify-center bg-accent/20">
                  <img src="/Founder.svg" alt="Helsing Venn" className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground">Helsing Venn</div>
                  <div className="text-sm text-primary font-medium">Founder & CEO</div>
                  <div className="mt-2 text-xs text-muted-foreground italic">Founded June 06, 2022</div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {values.map((v) => (
              <div key={v.title} className="card-tech rounded-2xl p-6">
                <div className="h-12 w-12 rounded-lg bg-accent/30 border border-border flex items-center justify-center mb-3 p-2">
                  <img src={v.icon} alt={v.title} className="h-full w-full object-contain" />
                </div>
                <div className="font-display font-semibold">{v.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Build the next generation of industrial operations with us</h2>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-6 py-3 text-sm font-medium text-primary-foreground glow">Contact Us <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium">Our Services</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
