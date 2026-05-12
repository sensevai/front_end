import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ArrowRight, Filter, X, CheckCircle2 } from "lucide-react";
import caseUptime from "@/assets/Predictive uptime for assembly cells.svg";
import caseOperator from "@/assets/Operator-first dashboard rollout.svg";
import caseAnomaly from "@/assets/Anomaly detection on rotating assets.svg";
import caseTimeSeries from "@/assets/Time-series infrastructure at scale.svg";
import caseCopilot from "@/assets/AI co-pilot for plant engineers.svg";
import caseIntelligence from "@/assets/Executive intelligence for operations.svg";
import casePower from "@/assets/Smart power distribution for factories.svg";
import caseHVAC from "@/assets/HVAC system monitoring in skyscrapers.svg";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies | Sensevai Industrial Intelligence" },
      { name: "description", content: "Explore how Sensevai transforms industrial operations through AI-powered sensor data analysis and predictive maintenance." },
    ],
  }),
  component: CaseStudies,
});

const allCases = [
  { 
    img: caseUptime, sector: "Manufacturing", tag: "Robot Technology", title: "Predictive uptime for assembly cells", client: "Automotive OEM", result: "38% reduction in downtime",
    content: "By implementing high-frequency vibration analysis on robotic assembly arms, we enabled the team to identify bearing wear 72 hours before failure. This transition from reactive to predictive maintenance saved the facility over $45k per month in lost production time."
  },
  { 
    img: caseOperator, sector: "Logistics", tag: "User Research", title: "Operator-first dashboard rollout", client: "Logistics Hub", result: "92% operator adoption rate",
    content: "Standard industrial dashboards are often too complex for floor operators. We redesigned the interface using high-contrast visual cues and touch-optimized controls, resulting in a 92% adoption rate and a 15% improvement in sorting throughput."
  },
  { 
    img: caseAnomaly, sector: "Energy", tag: "Machine Learning", title: "Anomaly detection on rotating assets", client: "Power Plant", result: "Saved $1.2M in repair costs",
    content: "Our AI engine analyzed thermal and acoustic signals from three primary turbines. In Q3, the system flagged a sub-harmonic vibration pattern that indicated a loose coupling. Early intervention prevented a catastrophic failure that would have cost $1.2M."
  },
  { 
    img: caseTimeSeries, sector: "Infrastructure", tag: "Data Science", title: "Time-series infrastructure at scale", client: "Steel Mill", result: "Processing 5M signals/sec",
    content: "A global steel manufacturer needed to unify telemetry from 4,000 legacy PLCs. We deployed a distributed Kafka-based ingestion layer that currently processes 5 million signals per second with sub-100ms latency, enabling mill-wide OEE tracking."
  },
  { 
    img: caseCopilot, sector: "Manufacturing", tag: "Artificial Intelligence", title: "AI co-pilot for plant engineers", client: "Chemical Factory", result: "Reduced troubleshooting time by 60%",
    content: "We integrated a Large Language Model (LLM) with the factory's technical manual database and live sensor streams. Engineers can now ask 'Why is the pressure in Tank 4 dropping?' and receive a cited answer in seconds, cutting troubleshooting time by 60%."
  },
  { 
    img: caseIntelligence, sector: "Infrastructure", tag: "BI Execution", title: "Executive intelligence for operations", client: "Global Fleet", result: "Real-time OEE across 12 sites",
    content: "For a multinational industrial group, we built a unified executive command center. By normalizing data across 12 different sites and 4 different MES systems, we provided the board with a single source of truth for global operational efficiency."
  },
  { 
    img: casePower, sector: "Energy", tag: "Energy Optimization", title: "Smart power distribution for factories", client: "Smart Grid", result: "15% energy cost saving",
    content: "By correlating machine duty cycles with peak energy pricing, our platform automatically suggests maintenance and production shifts to low-cost hours. This algorithmic load balancing reduced the client's monthly energy spend by 15%."
  },
  { 
    img: caseHVAC, sector: "Infrastructure", tag: "Predictive Maintenance", title: "HVAC system monitoring in skyscrapers", client: "Property Management", result: "Zero unplanned cooling failures",
    content: "Monitoring 45 high-rise buildings in Chicago, our edge agents track chiller health in real-time. Over the last two summers, we predicted 12 potential compressor failures, ensuring zero unplanned cooling outages during peak heatwaves."
  },
];

function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCase, setSelectedCase] = useState<any>(null);

  const filteredCases = activeFilter === "All" 
    ? allCases 
    : allCases.filter(c => c.sector === activeFilter);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-hero border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-mono uppercase tracking-widest text-primary mb-6">
            Explore Impact
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Case <span className="text-gradient">Studies</span></h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world stories of how industrial leaders use Sensevai to drive efficiency, reliability, and intelligence across their operations.
          </p>
        </div>
      </section>

      {/* FILTER / LIST */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-3">
            <Filter className="h-5 w-5 text-primary" />
            <span className="font-display font-semibold">Filter by Sector:</span>
            <div className="flex flex-wrap gap-2">
              {["All", "Manufacturing", "Energy", "Logistics", "Infrastructure"].map(f => (
                <button 
                  key={f} 
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 ${f === activeFilter ? "bg-primary text-primary-foreground border-primary shadow-glow" : "border-border hover:bg-card text-muted-foreground hover:text-foreground"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="text-sm text-muted-foreground">Showing {filteredCases.length} projects</div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCases.map((c, i) => (
            <div key={i} className="group flex flex-col card-tech rounded-2xl overflow-hidden h-full">
              <div className="relative aspect-video overflow-hidden">
                <img src={c.img} alt={c.title} className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-background/90 backdrop-blur px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-primary border border-primary/30">{c.tag}</span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-[11px] font-mono uppercase tracking-widest text-primary mb-2">{c.client}</div>
                <h3 className="text-xl font-display font-bold leading-tight mb-4">{c.title}</h3>
                <div className="mt-auto pt-6 border-t border-border/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Key Result:</span>
                    <span className="font-semibold text-primary">{c.result}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedCase(c)}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary group/link hover:opacity-80 transition">
                    Read Full Story <ArrowRight className="h-3 w-3 group-hover/link:translate-x-1 transition" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-card/30 border-y border-border/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to write your own success story?</h2>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-cta-gradient pl-6 pr-1.5 py-1.5 text-sm font-medium text-primary-foreground glow group">
            <span className="py-1.5">Start Your Project</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-primary group-hover:translate-x-0.5 transition">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      <Footer />

      {/* MODAL */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative w-full max-w-2xl max-h-[90vh] bg-card border border-border shadow-2xl rounded-3xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col">
            <button 
              onClick={() => setSelectedCase(null)}
              className="absolute top-4 right-4 z-20 h-10 w-10 rounded-full bg-background/50 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all shadow-lg">
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-y-auto">
              <div className="aspect-video w-full overflow-hidden shrink-0">
                <img src={selectedCase.img} alt={selectedCase.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 md:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-primary">{selectedCase.tag}</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{selectedCase.client}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-bold leading-tight mb-6">{selectedCase.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {selectedCase.content}
                </p>
                <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">Impact Delivered</div>
                    <div className="text-xl font-bold text-primary">{selectedCase.result}</div>
                  </div>
                  <CheckCircle2 className="h-8 w-8 text-primary/40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
