import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Code, Box, Globe, Cpu, Key } from "lucide-react";

export const Route = createFileRoute("/api")({
  head: () => ({
    meta: [
      { title: "API Reference | Sensevai" },
      { name: "description", content: "Integrate Sensevai with your existing systems using our REST, gRPC, and WebSocket APIs." },
    ],
  }),
  component: ApiPage,
});

function ApiPage() {
  const apis = [
    { icon: "/REST API.svg", title: "REST API", desc: "Manage assets, users, and historical data retrieval over standard HTTP." },
    { icon: "/Edge API.svg", title: "Edge API", desc: "Local-first ingestion and real-time control for edge computing nodes." },
    { icon: "/SDKs.svg", title: "SDKs", desc: "Native libraries for Python, Go, Node.js, and C++ industrial clients." },
    { icon: "/Auth.svg", title: "Auth", desc: "Secure your integrations with OAuth2 and fine-grained API keys." },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="relative overflow-hidden bg-hero border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-mono uppercase tracking-widest text-primary mb-6">
              Developers First
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Integrate <span className="text-gradient">Anything</span></h1>
            <p className="text-lg text-muted-foreground">Sensevai is built on a high-performance, developer-first architecture. Connect your existing ERP, MES, or SCADA systems with ease.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {apis.map((api) => (
            <div key={api.title} className="card-tech rounded-3xl p-8 flex gap-6">
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <img src={api.icon} alt={api.title} className="h-6 w-6 opacity-80" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl mb-2">{api.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{api.desc}</p>
                <Link to="/docs" className="text-xs font-mono uppercase tracking-widest text-primary hover:underline">View Documentation →</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-10 card-tech rounded-3xl bg-card/40 flex flex-col md:flex-row items-center gap-8 justify-between">
          <div className="flex gap-4 items-center">
            <img src="/API Keys & Security.svg" alt="Security" className="h-12 w-12 opacity-80" />
            <div>
              <h4 className="font-display font-bold text-lg text-foreground">API Keys & Security</h4>
              <p className="text-sm text-muted-foreground">Generate production keys in the dashboard under settings.</p>
            </div>
          </div>
          <Link to="/product" className="rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition">
            Explore Platform
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
