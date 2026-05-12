import { createFileRoute, Link } from "@tanstack/react-router";
import React from 'react';
import {
  Bot,
  Cpu,
  Activity,
  ShieldCheck,
  Zap,
  Layers,
  Settings,
  BarChart3,
  Database,
  ArrowRight
} from 'lucide-react';
import { Header, DASHBOARD_URL } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Sensevai Intelligence Engine — Product" },
      { name: "description", content: "AI-powered industrial sensor data processing platform. Architecture, features, and live UI preview of the Sensevai Intelligence Engine." },
      { property: "og:title", content: "Sensevai Intelligence Engine — Product" },
      { property: "og:description", content: "AI-powered industrial sensor data processing platform." },
    ],
  }),
  component: SensevaiProductPage,
});

// --- Sub-Components ---
const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="p-8 bg-[#2A2420]/40 border border-white/5 rounded-3xl hover:border-[#DD9E59]/30 transition-all group relative overflow-hidden">
    <div className="absolute top-0 right-0 w-24 h-24 bg-[#DD9E59]/5 rounded-bl-full -mr-10 -mt-10 group-hover:bg-[#DD9E59]/10 transition-colors" />
    <div className="mb-6 p-4 bg-[#A47251]/10 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-500">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-[#F0D8A1]">{title}</h3>
    <p className="text-[#F0D8A1]/60 text-sm leading-relaxed">{description}</p>
  </div>
);

const TechBadge = ({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 font-mono text-[10px] uppercase tracking-wider text-[#DCF0C3]">
    {children}
  </span>
);

const BoxSelect = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/><path d="M3 9h18"/><path d="M3 15h18"/>
  </svg>
);

function SensevaiProductPage() {
  return (
    <div className="min-h-screen bg-[#1A1614] text-[#F0D8A1] font-sans selection:bg-[#DCF0C3] selection:text-black antialiased">
      <Header />
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden px-6 pt-24 pb-32 lg:pt-40">
        {/* Background Ambient Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#A47251] rounded-full blur-[140px] opacity-20 animate-pulse" />
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#DD9E59] rounded-full blur-[120px] opacity-10" />
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center space-x-3 px-3 py-1 rounded-full border border-[#DD9E59]/30 bg-[#A47251]/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DCF0C3] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DCF0C3]"></span>
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#DD9E59]">v2.0 • Industrial IOT Intelligence</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold leading-[0.9] tracking-tighter text-[#F0D8A1]">
              Bring Force of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DD9E59] via-[#F0D8A1] to-[#DCF0C3]">
                Industrial AI
              </span>
            </h1>
            
            <p className="text-xl text-[#F0D8A1]/70 max-w-xl leading-relaxed font-light">
              Transform high-frequency sensor streams into predictive intelligence. Built for plants, fleets, and infrastructure operating at enterprise scale.
            </p>
            
            <div className="flex flex-wrap gap-5 pt-6">
              <Link to="/contact" className="group relative px-8 py-4 bg-[#DD9E59] text-[#1A1614] font-bold rounded-xl overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(221,158,89,0.4)]">
                <span className="relative z-10 flex items-center gap-2">
                  Explore Platform <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-[#DD9E59]/40 backdrop-blur-md rounded-xl hover:bg-[#DD9E59]/10 transition-all font-semibold flex items-center">
                Open Dashboard
              </a>
            </div>
            
            <div className="flex items-center gap-6 pt-8 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-[#DCF0C3]">H100</span>
                <span className="text-[10px] font-mono uppercase opacity-50 tracking-widest">NVIDIA Powered</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-[#DCF0C3]">AWS P5</span>
                <span className="text-[10px] font-mono uppercase opacity-50 tracking-widest">Infra Ready</span>
              </div>
            </div>
          </div>

          {/* Hero Visual - Glassmorphic Card */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#A47251] to-[#DCF0C3] rounded-[2rem] blur-2xl opacity-10 animate-pulse" />
            <div className="relative bg-[#2A2420]/40 border border-white/10 backdrop-blur-2xl rounded-3xl p-3 shadow-2xl overflow-hidden">
              <img
                src="/Product page hero img.svg"
                alt="Sensevai Dashboard Preview"
                className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614] via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 p-6 bg-black/60 backdrop-blur-xl rounded-2xl border border-white/10 max-w-xs">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-[#DCF0C3]" />
                  <span className="text-[10px] font-mono text-[#DCF0C3] uppercase tracking-tighter">Live Telemetry Ingress</span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#DD9E59] w-[70%] animate-progress" />
                  </div>
                  <p className="text-[9px] text-white/40 font-mono">OPTIMIZING VIA TENSORRT...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LOGO MARQUEE / TECH STACK */}
      <div className="border-y border-white/5 bg-white/[0.02] py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.4em] mb-10 text-[#DD9E59]/60 italic">Integrated NVIDIA SDK Architecture</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 hover:opacity-80 transition-opacity">
            {['TensorRT', 'CUDA', 'Triton', 'DeepStream', 'Omniverse'].map((tech) => (
              <span key={tech} className="font-mono font-black tracking-tighter text-2xl uppercase italic">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3. CORE FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 italic">Built for the <br />Industrial Edge</h2>
            <p className="text-[#F0D8A1]/60 leading-relaxed">
              Sensevai bridges the gap between raw physical signals and autonomous decision making.
              Our stack is optimized for the most demanding GPU environments.
            </p>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent hidden md:block mb-4" />
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<img src="/Real-time Inference.svg" alt="Inference" className="w-8 h-8" />}
            title="Real-time Inference"
            description="Ultra-low latency processing of high-frequency industrial telemetry using NVIDIA Triton and TensorRT."
          />
          <FeatureCard
            icon={<img src="/Predictive Maintenance.svg" alt="Maintenance" className="w-8 h-8" />}
            title="Predictive Maintenance"
            description="Continuous analysis of vibration, pressure, and temperature to predict failures before they happen."
          />
          <FeatureCard
            icon={<img src="/Digital Twins.svg" alt="Digital Twins" className="w-8 h-8" />}
            title="Digital Twins"
            description="NVIDIA Omniverse integration to simulate industrial scenarios and optimize utilization."
          />
        </div>
      </section>

      {/* 4. DATA PIPELINE VISUALIZATION */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4 space-y-6 sticky top-24">
            <h3 className="text-[#DCF0C3] font-mono text-xs tracking-widest uppercase italic">The Signal Chain</h3>
            <h2 className="text-4xl font-bold leading-tight italic">From Sensor to <br />Autonomous Action</h2>
            <p className="text-[#F0D8A1]/60 leading-relaxed">
              Every data point collected is processed through four distinct intelligence layers, ensuring zero-latency insights for critical infrastructure.
            </p>
            <div className="pt-4">
              <TechBadge>AWS P5 Optimized</TechBadge>
            </div>
          </div>
          
          <div className="lg:col-span-8 space-y-4">
            {[
              { id: '01', title: 'Ingest & Edge', desc: 'Capture vibration, thermal, and pressure data via NVIDIA DeepStream gateways.', icon: "/Ingest & Edge.svg" },
              { id: '02', title: 'Neural Optimization', desc: 'Quantize models via TensorRT for inference on H100 architecture.', icon: "/Neural Optimization.svg" },
              { id: '03', title: 'Omniverse Simulation', desc: 'Validate anomalies in a physics-accurate digital twin environment.', icon: "/Omniverse Simulation.svg" },
              { id: '04', title: 'Predictive Output', desc: 'Generate automated operational analytics and maintenance schedules.', icon: "/Predictive Output.svg" }
            ].map((step, idx) => (
              <div key={idx} className="group relative p-8 bg-[#2A2420]/30 border border-white/5 rounded-2xl flex gap-8 items-start hover:bg-[#A47251]/10 transition-colors">
                <span className="font-mono text-4xl font-black text-white/5 group-hover:text-[#DD9E59]/20 transition-colors">{step.id}</span>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <img src={step.icon} alt={step.title} className="w-5 h-5" />
                    <h4 className="font-bold text-xl">{step.title}</h4>
                  </div>
                  <p className="text-sm text-[#F0D8A1]/60 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INFRASTRUCTURE / CTA SECTION */}
      <section className="relative py-32 overflow-hidden px-6">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-[#2A2420]/60 backdrop-blur-3xl border border-[#DD9E59]/20 rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#DCF0C3]/10 blur-3xl rounded-full" />
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 italic">Ready to accelerate your <br />industrial intelligence?</h2>
            <p className="text-[#F0D8A1]/70 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Leverage the power of NVIDIA H100 and AWS P5 instances. Deploy Sensevai today and transform your operational sensor data into a competitive advantage.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="px-10 py-5 bg-[#DD9E59] text-[#1A1614] rounded-2xl hover:bg-[#DD9E59]/90 transition-all font-bold">
                Contact Enterprise
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/5">
              {[
                { label: 'Latency', val: '< 100ms' },
                { label: 'Throughput', val: '1.2B/day' },
                { label: 'Uptime', val: '99.99%' },
                { label: 'GPU Util', val: '94%' }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-[#DD9E59] font-mono text-[10px] uppercase tracking-widest">{stat.label}</p>
                  <p className="text-2xl font-bold text-[#F0D8A1]">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Subtle Bottom Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#DCF0C3]/50 to-transparent" />
      </section>
      
      <Footer />
    </div>
  );
}
