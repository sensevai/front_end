import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef } from "react";
import heroImg from "@/assets/hero-robot.svg";
import about1 from "@/assets/about-1.svg";
import about2 from "@/assets/about-2.svg";
import whyChooseUs from "@/assets/Why Choose us.svg";
import caseUptime from "@/assets/Predictive uptime for assembly cells.svg";
import caseOperator from "@/assets/Operator-first dashboard rollout.svg";
import caseAnomaly from "@/assets/Anomaly detection on rotating assets.svg";
import caseTimeSeries from "@/assets/Time-series infrastructure at scale.svg";
import caseCopilot from "@/assets/AI co-pilot for plant engineers.svg";
import caseIntelligence from "@/assets/Executive intelligence for operations.svg";
import peterJohns from "@/assets/Peter Johns.svg";
import sarahJenkins from "@/assets/Sarah Jenkins.svg";
import michaelRossi from "@/assets/Michael Rossi.svg";
import { Header, DASHBOARD_URL } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import ReCAPTCHA from "react-google-recaptcha";
import {
  ArrowRight,
  ChevronLeft, ChevronRight, Plus, Minus, Quote, CheckCircle2, CloudCog, Activity, Network, Sparkles
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sensevai — Industrial IoT Sensor Intelligence Platform" },
      { name: "description", content: "Turn industrial sensor data into real-time insights and predictive intelligence with Sensevai's AI-powered platform." },
      { property: "og:title", content: "Sensevai — Industrial IoT Sensor Intelligence Platform" },
      { property: "og:description", content: "Turn industrial sensor data into real-time insights and predictive intelligence." },
    ],
  }),
  component: Landing,
});

const RoundCTA = ({ children, href, to, variant = "primary" }: any) => {
  const base = "inline-flex items-center gap-2 rounded-full pl-6 pr-1.5 py-1.5 text-sm font-medium transition group";
  const styles = variant === "primary"
    ? "bg-cta-gradient text-primary-foreground hover:opacity-90 glow"
    : "border border-border bg-card/40 text-foreground hover:bg-card";
  const inner = (
    <>
      <span className="py-1.5">{children}</span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-primary group-hover:translate-x-0.5 transition">
        <ArrowRight className="h-4 w-4" />
      </span>
    </>
  );
  if (to) return <Link to={to} className={`${base} ${styles}`}>{inner}</Link>;
  return <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`${base} ${styles}`}>{inner}</a>;
};

const services = [
  { icon: "/Robotic Automation icon.svg", title: "Robotic Automation", desc: "Connect industrial robots and PLCs with real-time sensor telemetry and control." },
  { icon: "/Machine Learning icon.svg", title: "Machine Learning", desc: "Train custom anomaly models on your asset data using GPU-accelerated pipelines." },
  { icon: "/Education & Enablement icon.svg", title: "Education & Enablement", desc: "Research-grade datasets and notebooks for reliability and process engineering." },
  { icon: "/Predictive Analysis icon.svg", title: "Predictive Analysis", desc: "Forecast failures and optimize OEE with built-in ML and statistical models." },
];

const cases = [
  { img: caseUptime, tag: "Robot Technology", title: "Predictive uptime for assembly cells" },
  { img: caseOperator, tag: "User Research", title: "Operator-first dashboard rollout" },
  { img: caseAnomaly, tag: "Machine Learning", title: "Anomaly detection on rotating assets" },
  { img: caseTimeSeries, tag: "Data Science", title: "Time-series infrastructure at scale" },
  { img: caseCopilot, tag: "Artificial Intelligence", title: "AI co-pilot for plant engineers" },
  { img: caseIntelligence, tag: "BI Execution", title: "Executive intelligence for operations" },
];

const faqs = [
  { q: "What sensors and protocols does Sensevai support?", a: "We support MQTT, OPC-UA, Modbus, REST, and most major industrial gateways out of the box." },
  { q: "How fast can we deploy on our plant floor?", a: "Most teams go from connection to first dashboard in under a week with our edge agents." },
  { q: "Where is the data processed and stored?", a: "You choose: cloud, hybrid, or on-prem. All telemetry stays inside your security perimeter." },
  { q: "Can I integrate with existing SCADA / MES systems?", a: "Yes. Sensevai exposes REST and gRPC APIs and ships native SCADA/MES connectors." },
  { q: "How does pricing scale with assets?", a: "Per-asset and per-stream tiers — predictable as you grow from one site to global fleets." },
];

const testimonials = [
  {
    name: "Ethan Caldwell",
    role: "Operations Director · Manufacturing Sector",
    quote: "“Sensevai changed how we monitor industrial operations. Instead of reacting to machine failures, we now predict issues before they disrupt production.”",
    img: peterJohns
  },
  {
    name: "Matthew Grayson",
    role: "Industrial Systems Manager · Energy Infrastructure",
    quote: "“The real-time intelligence and predictive analytics gave our engineering teams visibility we never had before. We reduced downtime significantly within weeks.”",
    img: sarahJenkins
  },
  {
    name: "Adrian Foster",
    role: "Technical Lead · Smart Factory Operations",
    quote: "“We were collecting sensor data for years without meaningful insight. Sensevai transformed that data into operational intelligence our teams can actually use.”",
    img: michaelRossi
  }
];

function Landing() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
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
      const response = await fetch("https://formspree.io/f/mojryjgn", {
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

  const nextTestimonial = () => setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 bg-grid opacity-40 mask-fade-b" />
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-mono uppercase tracking-widest text-primary mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
              v2.0 · Industrial IoT
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
              We Turn Industrial Sensor Data Into <br />
              <span className="text-gradient">Predictive Intelligence</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Sensevai helps you connect industrial IoT sensors, monitor operations in real time, and predict equipment failures before downtime impacts your business.
            </p>
            <div className="mt-4 p-4 rounded-2xl bg-primary/5 border border-primary/20 max-w-xl">
              <p className="text-sm text-primary-foreground font-medium leading-relaxed">
                We built Sensevai for industries that need more than dashboards. You need intelligent visibility, proactive maintenance, and AI-driven operational control across your industrial ecosystem.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <RoundCTA to="/contact" variant="primary">Request Enterprise Demo</RoundCTA>
              <RoundCTA to="/product" variant="secondary">Explore Industrial Intelligence</RoundCTA>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <img src={heroImg} alt="AI-powered industrial sensor monitoring" width={1536} height={1280}
                 className="relative rounded-2xl border border-border/50 shadow-2xl" />
          </div>
        </div>
      </section>

      {/* ABOUT — Empowering People */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 h-32 w-32 rounded-2xl bg-primary/10 border border-primary/20" />
            <img src={about1} alt="AI engineering" loading="lazy" width={1024} height={1024}
                 className="relative rounded-2xl w-full max-w-md" />
            <img src={about2} alt="Robotic hand" loading="lazy" width={1024} height={1024}
                 className="absolute -bottom-10 -right-4 sm:right-8 lg:-right-4 w-40 sm:w-52 rounded-2xl border-4 border-background shadow-xl" />
            <div className="absolute -bottom-4 left-8 h-20 w-20 rounded-2xl border-4 border-primary/40 hidden md:block" />
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">About Us</div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Empowering Operations <br /> By Keeping Them Intelligent
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl">
              Sensevai unifies sensor connectivity, real-time analytics, and predictive AI in one industrial-grade platform — so your teams act on insight, not noise.
            </p>
            <div className="mt-8 space-y-5">
              {[
                ["100% Industrial Reliability", "Built for harsh environments with edge buffering, redundancy, and 99.99% uptime SLA."],
                ["AI Quality Assurance", "Every prediction comes with a confidence score and full traceability for audits."],
              ].map(([t, d]) => (
                <div key={t as string} className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-display font-semibold">{t}</div>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8"><RoundCTA to="/about">Read More</RoundCTA></div>
          </div>
        </div>
      </section>

      {/* SERVICES — text left, 2x2 cards right */}
      <section className="relative bg-card/30 border-y border-border/50 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">Services We Provide</div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Our Purpose is To <br /> Deliver Excellence in <br /> Service and Execution
            </h2>
            <p className="mt-5 text-muted-foreground max-w-md">
              From sensor connectivity to predictive maintenance — Sensevai gives industrial teams a single, intelligent control plane for the entire operation.
            </p>
            <div className="mt-8"><RoundCTA to="/services">Read More</RoundCTA></div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {services.map((s, i) => (
              <div key={s.title} className={`card-tech rounded-2xl p-6 text-center hover:border-primary/40 transition ${i % 2 === 1 ? "sm:translate-y-8" : ""}`}>
                <div className="mx-auto h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 p-3">
                  <img src={s.icon} alt={s.title} className="h-full w-full object-contain" />
                </div>
                <h3 className="font-display font-semibold">{s.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{s.desc}</p>
                <div className="mt-4 text-[11px] font-mono uppercase tracking-wider text-primary">Read More</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI DATA ANALYSIS — dark with robot */}
      <section className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <img src={whyChooseUs} alt="Why Choose Sensevai" loading="lazy" width={1536} height={1280}
               className="rounded-2xl w-full lg:max-w-xl" />
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">Why Choose Us</div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Get a Closer Look at How <br /> Industry Evolves with <br /> <span className="text-gradient">AI Data Analysis</span>
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl">
              Sensevai turns millions of sensor signals into the few decisions that matter — from anomaly detection to maintenance scheduling and OEE optimization.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Real-time anomaly detection across every connected asset",
                "Failure prediction models with explainable confidence",
                "OEE optimization recommendations for operators",
              ].map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-foreground/90">
                  <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-cta-gradient text-primary-foreground text-[10px]">›</span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8"><RoundCTA to="/product">Sensevai QUANTARA</RoundCTA></div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="text-center mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">Case Study</div>
          <h2 className="text-3xl md:text-5xl font-bold">Explore Our Case Studies</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cases.map((c, i) => (
            <a href="#" key={i} className="group relative rounded-2xl overflow-hidden card-tech aspect-[4/3]">
              <img src={c.img} alt={c.title} loading="lazy" width={1024} height={1024}
                   className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="rounded-full bg-background/80 backdrop-blur px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-primary border border-primary/30">{c.tag}</span>
              </div>
              <div className="absolute bottom-4 left-4 right-12">
                <h3 className="font-display font-semibold text-lg leading-snug">{c.title}</h3>
              </div>
              <div className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-cta-gradient flex items-center justify-center text-primary-foreground glow">
                <ArrowRight className="h-4 w-4" />
              </div>
            </a>
          ))}
        </div>
        <div className="mt-12 flex justify-center"><RoundCTA to="/case-studies">View All</RoundCTA></div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-card/30 border-y border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">Testimonials</div>
            <h2 className="text-3xl md:text-5xl font-bold">Hear it From Our Clients</h2>
          </div>
          <div className="card-tech rounded-3xl p-6 md:p-10 max-w-4xl mx-auto relative">
            <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-10 items-center">
              <div className="relative shrink-0">
                <img src={testimonials[activeTestimonial].img} alt={testimonials[activeTestimonial].name} loading="lazy" width={1024} height={1024}
                     className="h-28 w-28 md:h-36 md:w-36 rounded-2xl object-cover" />
                <span className="absolute -bottom-3 -left-3 h-12 w-12 rounded-full bg-cta-gradient flex items-center justify-center text-primary-foreground">
                  <Quote className="h-5 w-5" />
                </span>
              </div>
              <div>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed italic">
                  {testimonials[activeTestimonial].quote}
                </p>
                <div className="mt-5 font-display font-semibold text-primary">{testimonials[activeTestimonial].name}</div>
                <div className="text-xs text-muted-foreground">{testimonials[activeTestimonial].role}</div>
              </div>
              <div className="hidden md:flex flex-col gap-3">
                <button onClick={prevTestimonial} className="h-10 w-10 rounded-full border border-border flex items-center justify-center hover:bg-card transition-colors"><ChevronLeft className="h-4 w-4" /></button>
                <button onClick={nextTestimonial} className="h-10 w-10 rounded-full bg-cta-gradient text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity"><ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="mt-8 flex md:hidden justify-center gap-4">
              <button onClick={prevTestimonial} className="h-10 w-10 rounded-full border border-border flex items-center justify-center bg-background"><ChevronLeft className="h-4 w-4" /></button>
              <button onClick={nextTestimonial} className="h-10 w-10 rounded-full bg-cta-gradient text-primary-foreground flex items-center justify-center"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
            {["SIEMENS", "ABB", "BOSCH", "HONEYWELL", "ROCKWELL"].map((b) => (
              <span key={b} className="text-sm font-mono tracking-[0.3em] text-muted-foreground">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">Pricing Plans</div>
            <h2 className="text-3xl md:text-5xl font-bold">Flexible Plans for Every Operation</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Scalable intelligence from single facilities to global industrial fleets.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Starter", price: "19", desc: "Best for single-site monitoring", to: "https://buy.stripe.com/test_cNi14n7x1dLo2282dM7IY00", features: ["Up to 10 connected assets", "Real-time dashboards", "Basic anomaly alerts", "Standard support"] },
              { name: "Pro", price: "49", desc: "For teams scaling intelligence", to: "https://buy.stripe.com/test_fZueVddVp9v89uA9Ge7IY01", features: ["Up to 50 connected assets", "Predictive failure modeling", "Advanced root-cause analysis", "Priority 24/7 support"], popular: true },
              { name: "Enterprise", price: "Custom", desc: "Global fleet management", to: "/contact", features: ["Unlimited connected assets", "On-prem or hybrid deployment", "Custom AI model training", "Dedicated success manager"] },
            ].map((p) => (
              <div key={p.name} className={`relative card-tech rounded-3xl p-8 flex flex-col ${p.popular ? "border-primary/50 shadow-glow bg-card" : "bg-card/40"}`}>
                {p.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-cta-gradient px-4 py-1 text-[10px] font-mono uppercase tracking-widest text-primary-foreground">Most Popular</div>
                )}
                <div className="mb-6">
                  <h3 className="font-display font-bold text-xl">{p.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-bold">{p.price === "Custom" ? "" : "$"}</span>
                    <span className="text-5xl font-bold">{p.price}</span>
                    <span className="text-muted-foreground">{p.price === "Custom" ? "" : "/mo"}</span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
                </div>
                <ul className="mb-8 space-y-4 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <RoundCTA to={p.to} href={p.to.startsWith("http") ? p.to : undefined} variant={p.popular ? "primary" : "secondary"}>Get Started</RoundCTA>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + CONTACT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">FAQs</div>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">Frequently Asked <br /> Questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} defaultOpen={i === 0} />)}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -top-4 -right-4 h-24 w-24 rounded-2xl border-4 border-primary/30 hidden md:block" />
          <div className="card-tech rounded-3xl p-6 md:p-10 relative">
            {status === "success" ? (
              <div className="text-center py-12 space-y-4">
                <div className="mx-auto h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Thank You!</h3>
                <p className="text-sm text-muted-foreground">Your message has been received. We'll be in touch shortly.</p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-xs font-mono uppercase tracking-widest text-primary hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <h3 className="text-2xl md:text-3xl font-bold">Need any Help!</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Tell us about your operation — we'll get back within one business day.</p>
                </div>
                <form className="space-y-3" onSubmit={handleSubmit}>
                  <input name="name" required className="w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" placeholder="Your Name" />
                  <input name="email" required className="w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" placeholder="Your Email" type="email" />
                  <input name="phone" className="w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" placeholder="Phone" />
                  <textarea name="message" required rows={4} className="w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary resize-none" placeholder="Message" />
                  
                  <div className="flex justify-center py-2 scale-90 sm:scale-100 origin-center">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey="6LcbMOQsAAAAAGtGJSlXcK3sJMjVRKFGt6aaIuHv"
                      theme="dark"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-[10px] text-red-500 text-center">Something went wrong. Please try again.</p>
                  )}
                  <div className="pt-2 flex justify-center">
                    <button 
                      disabled={status === "submitting"}
                      type="submit" 
                      className="inline-flex items-center gap-2 rounded-full pl-6 pr-1.5 py-1.5 text-sm font-medium bg-cta-gradient text-primary-foreground glow group disabled:opacity-50"
                    >
                      <span className="py-1.5">{status === "submitting" ? "Sending..." : "Submit Now"}</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-primary"><ArrowRight className="h-4 w-4" /></span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="card-tech rounded-2xl">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left">
        <span className="font-display text-sm md:text-base">{q}</span>
        <span className="h-8 w-8 shrink-0 rounded-full bg-cta-gradient flex items-center justify-center text-primary-foreground">
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      {open && <div className="px-5 pb-5 text-sm text-muted-foreground">{a}</div>}
    </div>
  );
}
