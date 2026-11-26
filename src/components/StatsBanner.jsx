import React from 'react';
import { ShieldCheck, HeartHandshake, Zap, Radio } from 'lucide-react';

export default function StatsBanner() {
  const stats = [
    {
      icon: Zap,
      value: "94.8%",
      label: "Reunification Rate",
      sublabel: "Across electronics & personal goods"
    },
    {
      icon: Radio,
      value: "< 4 hrs",
      label: "Median Discovery Time",
      sublabel: "With AirTag beacon & serial indexing"
    },
    {
      icon: ShieldCheck,
      value: "100%",
      label: "Zero-Knowledge Claims",
      sublabel: "Secret question verification protects owners"
    },
    {
      icon: HeartHandshake,
      value: "14,800+",
      label: "Community Members",
      sublabel: "Active across airports, campuses & transit"
    }
  ];

  return (
    <section className="py-14 bg-white border-y border-[#D2D2D7]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
            Proven Network Reliability
          </h2>
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
            Designed with rigor. Trusted by thousands.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="text-center p-4 rounded-apple transition-all duration-200 hover:bg-[#F5F5F7]/80"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0071E3]/10 text-[#0071E3] mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F]">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#1D1D1F] mt-1">
                  {item.label}
                </div>
                <div className="text-[11px] sm:text-xs text-[#86868B] mt-0.5 max-w-[200px] mx-auto leading-tight">
                  {item.sublabel}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
