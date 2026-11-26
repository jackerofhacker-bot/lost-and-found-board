import React, { useState } from 'react';
import { 
  Radio, 
  Search, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Clock, 
  Sparkles,
  CheckCircle2,
  Navigation,
  Laptop,
  KeyRound,
  Headphones
} from 'lucide-react';

export default function Hero({ onOpenReport, onBrowseItems, onOpenRadar, onSelectItem, featuredItems }) {
  const [activeTab, setActiveTab] = useState('all');

  // Preview spotlight item
  const spotlight = featuredItems && featuredItems.length > 0 ? featuredItems[0] : null;

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28 bg-[#F5F5F7]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#0071E3]/10 via-[#0071E3]/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Eyebrow Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center space-x-2 bg-white/90 border border-[#D2D2D7] rounded-full px-3.5 py-1 text-xs font-medium text-[#1D1D1F] shadow-apple-subtle apple-blur-subtle hover:border-[#0071E3]/50 transition-colors cursor-pointer"
            onClick={onOpenRadar}
          >
            <span className="w-2 h-2 rounded-full bg-[#0071E3] animate-ping"></span>
            <span className="text-[#86868B]">Introducing</span>
            <span className="font-semibold text-[#1D1D1F]">Find My Radar Live Map</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0071E3]" />
          </div>
        </div>

        {/* Cinematic Main Headings (Apple Typographic Language) */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#1D1D1F] leading-[1.08] mb-6">
            Find what matters. <br />
            <span className="text-[#86868B] font-bold">Return what’s found.</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#86868B] font-normal max-w-2xl mx-auto leading-relaxed">
            The intelligent, zero-knowledge lost and found network. Powered by encrypted proximity beacons, serial verification, and a trusted community.
          </p>
        </div>

        {/* Primary Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-16">
          <button
            onClick={() => onOpenReport('lost')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-sm transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
          >
            <span>Report a Lost Item</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={() => onOpenReport('found')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white hover:bg-neutral-50 text-[#1D1D1F] font-medium text-sm border border-[#D2D2D7] transition-all shadow-apple-subtle flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>I Found Something</span>
          </button>

          <button
            onClick={onOpenRadar}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-black/5 hover:bg-black/10 text-[#1D1D1F] font-medium text-sm transition-all flex items-center justify-center gap-2"
          >
            <Radio className="w-4 h-4 text-[#0071E3]" />
            <span>Open Radar Map</span>
          </button>
        </div>

        {/* Cinematic Interactive Find My Interactive Radar Stage */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/80 rounded-apple-xl border border-[#D2D2D7]/80 p-6 sm:p-8 shadow-apple-card apple-blur-subtle relative overflow-hidden">
            
            {/* Top Bar of Stage */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-[#D2D2D7]/50 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-apple-sm bg-[#0071E3]/10 flex items-center justify-center text-[#0071E3]">
                  <Radio className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#1D1D1F] tracking-tight">Active Proximity Radar</h3>
                  <p className="text-xs text-[#86868B]">Real-time encrypted bluetooth signals & community checkpoints</p>
                </div>
              </div>

              {/* Status indicators */}
              <div className="flex items-center space-x-3 text-xs">
                <div className="flex items-center space-x-1.5 bg-[#F0FDF4] border border-[#BBF7D0] px-3 py-1 rounded-full text-[#15803D] font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#15803D] animate-ping"></span>
                  <span>Find Network Online</span>
                </div>
                <button 
                  onClick={onBrowseItems}
                  className="text-[#0071E3] font-medium hover:underline flex items-center gap-1"
                >
                  <span>View All 8+ Items</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Radar Simulation Canvas & Floating Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left Column: Visual Radar Circle (Apple Find My aesthetic) */}
              <div className="lg:col-span-7 relative h-72 sm:h-80 bg-neutral-950 rounded-apple overflow-hidden flex items-center justify-center border border-neutral-800 shadow-inner group">
                
                {/* Radar grid concentric circles */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-24 h-24 rounded-full border border-neutral-800"></div>
                  <div className="w-44 h-44 rounded-full border border-neutral-800/80"></div>
                  <div className="w-64 h-64 rounded-full border border-neutral-800/60"></div>
                  <div className="w-80 h-80 rounded-full border border-neutral-800/40"></div>
                  {/* Crosshairs */}
                  <div className="absolute w-full h-[1px] bg-neutral-800/50"></div>
                  <div className="absolute h-full w-[1px] bg-neutral-800/50"></div>
                </div>

                {/* Sweeping Radar Scanner Line */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-80 h-80 rounded-full bg-gradient-to-tr from-transparent via-[#0071E3]/20 to-transparent animate-radar-spin origin-center"></div>
                </div>

                {/* Central Finder Node (You) */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-5 h-5 rounded-full bg-[#0071E3] ring-4 ring-[#0071E3]/30 flex items-center justify-center shadow-lg shadow-[#0071E3]/50">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-[10px] text-white/70 font-medium mt-1">Your Location</span>
                </div>

                {/* Floating Item Nodes on Radar */}
                {featuredItems.slice(0, 4).map((item, index) => {
                  const positions = [
                    { top: '22%', left: '30%' },
                    { top: '35%', right: '24%' },
                    { bottom: '26%', left: '38%' },
                    { bottom: '20%', right: '32%' },
                  ];
                  const pos = positions[index] || { top: '50%', left: '50%' };
                  const isLost = item.type === 'lost';

                  return (
                    <div
                      key={item.id}
                      style={pos}
                      onClick={() => onSelectItem(item)}
                      className="absolute z-20 cursor-pointer group/node"
                    >
                      <div className="relative flex items-center justify-center">
                        <span 
                          className={`absolute w-7 h-7 rounded-full animate-ping opacity-75 ${
                            isLost ? 'bg-red-500' : 'bg-emerald-500'
                          }`}
                        />
                        <div 
                          className={`w-4 h-4 rounded-full border-2 border-white flex items-center justify-center shadow-md transition-transform group-hover/node:scale-125 ${
                            isLost ? 'bg-red-500' : 'bg-emerald-500'
                          }`}
                        />
                      </div>
                      
                      {/* Tooltip on hover */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/node:flex flex-col items-center pointer-events-none w-36">
                        <div className="bg-neutral-900/95 text-white text-[11px] py-1 px-2 rounded-md shadow-xl border border-neutral-700 text-center truncate w-full">
                          <p className="font-medium truncate">{item.title}</p>
                          <p className="text-[9px] text-neutral-400">{item.distance}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Bottom Radar Overlay Info */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-neutral-400 z-20">
                  <span className="flex items-center gap-1.5 font-mono text-[10px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>BEACON RANGE: 1.5 KM</span>
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500">ENCRYPTION: AES-GCM 256</span>
                </div>
              </div>

              {/* Right Column: Featured Discovered / Lost Preview Card */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                {spotlight && (
                  <div 
                    onClick={() => onSelectItem(spotlight)}
                    className="p-5 rounded-apple bg-[#F5F5F7] border border-[#D2D2D7]/80 hover:border-[#0071E3] transition-all cursor-pointer group shadow-xs"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        spotlight.type === 'lost' 
                          ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]' 
                          : 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
                      }`}>
                        {spotlight.type === 'lost' ? 'Reported Lost' : 'Item Discovered'}
                      </span>
                      <span className="text-[11px] text-[#86868B] flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Recently logged</span>
                      </span>
                    </div>

                    <div className="flex gap-4 items-center">
                      <img 
                        src={spotlight.images[0]} 
                        alt={spotlight.title} 
                        className="w-20 h-20 rounded-apple-sm object-cover border border-[#D2D2D7]/60 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#1D1D1F] truncate group-hover:text-[#0071E3] transition-colors">
                          {spotlight.title}
                        </h4>
                        <p className="text-xs text-[#86868B] flex items-center gap-1 mt-1 truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#0071E3] shrink-0" />
                          <span>{spotlight.location}</span>
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          {spotlight.hasAirTag && (
                            <span className="inline-flex items-center text-[10px] font-medium text-[#0071E3] bg-[#0071E3]/10 px-2 py-0.5 rounded-md">
                              AirTag Signal
                            </span>
                          )}
                          {spotlight.reward && (
                            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                              {spotlight.reward}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Benefit Cards (Apple 2-Column Specs) */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-apple-sm bg-white border border-[#D2D2D7]/70">
                    <ShieldCheck className="w-4 h-4 text-[#0071E3] mb-1.5" />
                    <h5 className="text-xs font-semibold text-[#1D1D1F]">Encrypted Verification</h5>
                    <p className="text-[11px] text-[#86868B] mt-0.5 leading-snug">
                      Private challenge questions ensure rightful ownership.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-apple-sm bg-white border border-[#D2D2D7]/70">
                    <Navigation className="w-4 h-4 text-[#0071E3] mb-1.5" />
                    <h5 className="text-xs font-semibold text-[#1D1D1F]">Geotagged Matching</h5>
                    <p className="text-[11px] text-[#86868B] mt-0.5 leading-snug">
                      Instant alerts when item matches reports in your perimeter.
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
