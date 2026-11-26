import React from 'react';
import { 
  ShieldCheck, 
  Radio, 
  Lock, 
  Sparkles, 
  Cpu, 
  Users, 
  ArrowRight,
  EyeOff,
  CheckCircle2
} from 'lucide-react';

export default function AboutSection({ onOpenReport }) {
  const pillars = [
    {
      icon: EyeOff,
      title: "End-to-End Privacy",
      desc: "No personal information is publicly broadcast. Phone numbers, full serial numbers, and home addresses are masked through zero-knowledge relays."
    },
    {
      icon: Radio,
      title: "AirTag & Beacon Mesh",
      desc: "Integrates with Apple Find My Bluetooth beacon protocols. Lost items can be located through proximity signals from nearby participating devices."
    },
    {
      icon: Lock,
      title: "Ownership Challenges",
      desc: "Anyone claiming an item must successfully answer the reporter's secret challenge question before handover arrangements are facilitated."
    },
    {
      icon: Users,
      title: "Verified Community Nodes",
      desc: "Partnered with campus security desks, airport lost property vaults, and transit centers for safe, supervised physical handovers."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3] mb-2 block">
            Architecture &amp; Philosophy
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D1D1F] tracking-tight leading-tight">
            Designed for privacy. <br />
            Engineered for reunification.
          </h2>
          <p className="text-base sm:text-lg text-[#86868B] mt-4 leading-relaxed font-normal">
            Losing an essential device or cherished heirloom is stressful. We built the Find Lost &amp; Found Board with the exact simplicity, cryptographic rigor, and visual elegance you expect from modern Apple platforms.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-apple-xl bg-[#F5F5F7] border border-[#D2D2D7]/70 hover:border-[#0071E3]/50 transition-all shadow-apple-subtle hover:shadow-apple-card group"
              >
                <div className="w-12 h-12 rounded-apple-sm bg-white border border-[#D2D2D7]/60 flex items-center justify-center text-[#0071E3] mb-4 shadow-xs group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#1D1D1F] mb-2 tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#86868B] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Step-by-Step Experience (Apple 3 Steps) */}
        <div className="bg-[#F5F5F7] rounded-apple-xl border border-[#D2D2D7]/80 p-8 sm:p-12 mb-16">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3] block mb-1">
              How It Works
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight">
              Three effortless steps from lost to reunited.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <span className="font-mono text-2xl font-black text-[#0071E3]">01</span>
              <h4 className="text-base font-bold text-[#1D1D1F]">Publish or Scan</h4>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Report a lost personal item with details and photo, or catalog an item you discovered on a train, campus, or airport.
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-2xl font-black text-[#0071E3]">02</span>
              <h4 className="text-base font-bold text-[#1D1D1F]">Smart Beacon Matching</h4>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Our proximity engine correlates locations, AirTag signals, categories, and serial numbers to notify matching parties.
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-2xl font-black text-[#0071E3]">03</span>
              <h4 className="text-base font-bold text-[#1D1D1F]">Verified Safe Handover</h4>
              <p className="text-xs text-[#86868B] leading-relaxed">
                The owner answers the secret challenge question. Handover instructions and safe pickup vaults are unlocked securely.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="text-center max-w-xl mx-auto">
          <h4 className="text-xl font-bold text-[#1D1D1F] mb-3">
            Missing something right now?
          </h4>
          <p className="text-xs text-[#86868B] mb-6">
            Broadcast an encrypted signal to nearby community finders in under two minutes.
          </p>
          <button
            onClick={() => onOpenReport('lost')}
            className="px-8 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold shadow-xs transition inline-flex items-center gap-2"
          >
            <span>Start Lost Item Report</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
