import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Sparkles, Bug, Zap, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/changelog")({
  head: () => ({
    meta: [
      { title: "Changelog | Sensevai" },
      { name: "description", content: "New features, improvements, and bug fixes for the Sensevai Intelligence Engine." },
    ],
  }),
  component: ChangelogPage,
});

const updates = [
  {
    version: "v2.4.0",
    date: "May 2026",
    title: "Edge Engine Optimization",
    type: "feature",
    desc: "We've rebuilt the edge ingestion layer in Rust, achieving a 40% reduction in CPU overhead for high-frequency vibration streams.",
    changes: ["New: Rust-based edge agent", "Improved: MQTT 5.0 support", "Fixed: Memory leak in long-running gRPC streams"]
  },
  {
    version: "v2.3.5",
    date: "April 2026",
    title: "Predictive Confidence Scores",
    type: "improvement",
    desc: "AI models now provide granular confidence scores for every anomaly detected, allowing operators to prioritize alerts more effectively.",
    changes: ["Added: Explainable AI metadata", "Updated: Dashboard alert grouping", "Improved: Historical data export speeds"]
  },
  {
    version: "v2.2.0",
    date: "March 2026",
    title: "Multi-Tenant Fleet Management",
    type: "feature",
    desc: "Manage multiple facilities and asset fleets from a single unified dashboard with strict data isolation.",
    changes: ["New: Site hierarchy explorer", "Added: Role-based access control (RBAC)", "Improved: Global OEE reporting"]
  }
];

function ChangelogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="relative overflow-hidden bg-hero border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Release <span className="text-gradient">Notes</span></h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Track the evolution of the Sensevai Intelligence Engine. New features, improvements, and technical updates.</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {updates.map((update) => (
            <div key={update.version} className="relative pl-8 md:pl-0">
              <div className="md:grid md:grid-cols-[160px_1fr] gap-12">
                <div className="mb-4 md:mb-0">
                  <div className="text-sm font-mono text-primary mb-1">{update.version}</div>
                  <div className="text-xs text-muted-foreground">{update.date}</div>
                </div>
                <div className="card-tech rounded-3xl p-8">
                  <div className="flex items-center gap-3 mb-4">
                    {update.type === "feature" ? <Sparkles className="h-5 w-5 text-primary" /> : <Zap className="h-5 w-5 text-primary" />}
                    <h3 className="text-2xl font-display font-bold">{update.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{update.desc}</p>
                  <ul className="space-y-2">
                    {update.changes.map(change => (
                      <li key={change} className="flex items-start gap-3 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        {change}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
