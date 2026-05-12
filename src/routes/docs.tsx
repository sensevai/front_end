import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Code, Zap, Shield, Search } from "lucide-react";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Documentation | Sensevai" },
      { name: "description", content: "Comprehensive guides and technical documentation for the Sensevai Industrial Intelligence Platform." },
    ],
  }),
  component: DocsPage,
});

function DocsPage() {
  const categories = [
    { icon: "/Getting Started icon.svg", title: "Getting Started", items: ["Quickstart Guide", "System Requirements", "Installation", "First Connection", "Identity & Access"] },
    { icon: "/Core Concepts icon.svg", title: "Core Concepts", items: ["Sensor Telemetry", "Data Streams", "Asset Hierarchy", "Logic Engines", "Event Bubbling"] },
    { icon: "/Security & Governance icon.svg", title: "Security & Governance", items: ["Authentication", "Role-Based Access", "Data Privacy", "Audit Logs", "Encryption at Rest"] },
    { icon: "/Technical Guides icon.svg", title: "Technical Guides", items: ["Edge Agent Setup", "Gateway Configuration", "Custom Protocols", "Troubleshooting", "Buffer Management"] },
  ];

  const apiReference = [
    { method: "GET", path: "/v2/assets", desc: "List all connected assets in the hierarchy." },
    { method: "POST", path: "/v2/telemetry", desc: "Push high-frequency telemetry packets." },
    { method: "GET", path: "/v2/alerts", desc: "Retrieve active alerts with confidence scores." },
    { method: "PATCH", path: "/v2/config", desc: "Update edge agent configuration parameters." },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="relative overflow-hidden bg-hero border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Technical <span className="text-gradient">Docs</span></h1>
            <p className="text-lg text-muted-foreground mb-8">Everything you need to connect, monitor, and scale your industrial operations with Sensevai.</p>
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input className="w-full rounded-full bg-card border border-border pl-11 pr-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition" placeholder="Search documentation..." />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        {/* Main Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {categories.map((cat) => (
            <div key={cat.title} className="card-tech rounded-2xl p-6">
              <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                <img src={cat.icon} alt={cat.title} className="h-5 w-5 opacity-80" />
              </div>
              <h3 className="font-display font-bold text-lg mb-4">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* API Deep Dive Section */}
        <div className="grid lg:grid-cols-3 gap-12 border-t border-border/50 pt-24">
          <div className="lg:col-span-1">
            <div className="text-xs font-mono uppercase tracking-widest text-primary mb-3">API Reference</div>
            <h2 className="text-3xl font-bold mb-6">Integrate your stack with Sensevai</h2>
            <p className="text-muted-foreground mb-8">
              Our REST API allows you to programmatically manage assets and retrieve intelligence data. Use Bearer token authentication for all requests.
            </p>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-card border border-border">
                <div className="text-xs font-mono text-primary mb-1">Base URL</div>
                <code className="text-sm">https://api.sensevai.com/v2</code>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <div className="text-xs font-mono text-primary mb-1">Rate Limit</div>
                <div className="text-sm">1,000 requests / minute</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="card-tech rounded-2xl p-8 overflow-hidden">
              <h4 className="font-display font-bold text-xl mb-6">Common Endpoints</h4>
              <div className="space-y-4">
                {apiReference.map(api => (
                  <div key={api.path} className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-xl bg-background/40 border border-border/50 group hover:border-primary/30 transition">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded w-fit ${api.method === "GET" ? "bg-green-500/10 text-green-500" : api.method === "POST" ? "bg-blue-500/10 text-blue-500" : "bg-amber-500/10 text-amber-500"}`}>
                      {api.method}
                    </span>
                    <code className="text-sm font-mono text-foreground shrink-0">{api.path}</code>
                    <p className="text-sm text-muted-foreground">{api.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-tech rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-display font-bold text-xl">Quick SDK Example</h4>
                <div className="flex gap-2">
                  <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Python</span>
                  <span className="text-[10px] font-mono text-muted-foreground bg-card px-2 py-0.5 rounded border border-border">Node.js</span>
                </div>
              </div>
              <pre className="bg-background/60 p-5 rounded-xl border border-border overflow-x-auto">
                <code className="text-xs text-muted-foreground leading-relaxed">
{`from sensevai import Client

client = Client(api_key="your_key")

# List active alerts with confidence > 0.8
alerts = client.alerts.list(min_confidence=0.8)

for alert in alerts:
    print(f"[{alert.timestamp}] {alert.message}")`}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
