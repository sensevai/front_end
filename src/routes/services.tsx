import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, DASHBOARD_URL } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Sensevai" },
      { name: "description", content: "Industrial IoT services: sensor connectivity, predictive maintenance, AI analytics and operator enablement." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: "/Sensor Connectivity icon.svg", title: "Sensor Connectivity", desc: "Plug into any industrial protocol — MQTT, OPC-UA, Modbus, REST — through edge agents with offline buffering." },
  { icon: "/Robotic Automation icon.svg", title: "Robotic Automation", desc: "Bring PLCs, robots, and motion controllers into one telemetry plane with sub-second control feedback." },
  { icon: "/Machine Learning icon.svg", title: "Machine Learning", desc: "Train custom anomaly and forecasting models on your asset history with GPU-accelerated pipelines." },
  { icon: "/Predictive Analysis icon.svg", title: "Predictive Analysis", desc: "Forecast failures, schedule maintenance windows, and optimize OEE with explainable confidence scores." },
  { icon: "/Industrial Security icon.svg", title: "Industrial Security", desc: "Zero-trust gateway, signed firmware updates, and on-prem options keep your telemetry inside your perimeter." },
  { icon: "/Process Integration icon.svg", title: "Process Integration", desc: "Native SCADA / MES / ERP connectors to push insights into the systems your teams already operate." },
  { icon: "/Operator Dashboards icon.svg", title: "Operator Dashboards", desc: "Role-based views for technicians, engineers and executives — from raw signal to KPI." },
  { icon: "/Education & Enablement icon.svg", title: "Education & Enablement", desc: "Hands-on workshops, datasets and notebooks to grow internal AI and reliability capability." },
];

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <section className="relative overflow-hidden bg-hero border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-xs font-mono uppercase tracking-widest text-primary-foreground/80 mb-3">Services</div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground max-w-3xl">A full operating system for industrial intelligence</h1>
          <p className="mt-5 text-primary-foreground/80 max-w-2xl">From sensor to decision — Sensevai delivers the end-to-end services industrial teams need to run smarter, safer and more profitable operations.</p>
          <div className="mt-8">
            <Link to="/product"
               className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground glow">
              Sensevai QUANTARA <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <div key={s.title} className="card-tech rounded-2xl p-6 hover:-translate-y-1 transition">
              <div className="h-12 w-12 rounded-xl bg-accent/30 border border-border flex items-center justify-center mb-4 p-2.5">
                <img src={s.icon} alt={s.title} className="h-full w-full object-contain" />
              </div>
              <h3 className="font-display font-semibold text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 card-tech rounded-3xl p-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to industrialize your data?</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Talk to our team about a pilot at your plant — most customers see first insights within two weeks.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-6 py-3 text-sm font-medium text-primary-foreground glow">Contact Us <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/product" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium">Explore Product</Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
