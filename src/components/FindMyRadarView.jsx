import React, { useState } from 'react';
import { 
  Radio, 
  MapPin, 
  Navigation, 
  Compass, 
  ShieldCheck, 
  Search, 
  Layers, 
  Volume2, 
  VolumeX, 
  ChevronRight,
  Sparkles,
  Maximize2
} from 'lucide-react';

export default function FindMyRadarView({ items, onSelectItem, onOpenReport }) {
  const [selectedRadarItem, setSelectedRadarItem] = useState(items[0] || null);
  const [radarRange, setRadarRange] = useState(2000); // meters
  const [filterType, setFilterType] = useState('all'); // all, lost, found
  const [isPinging, setIsPinging] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const filteredItems = items.filter(item => {
    if (filterType !== 'all' && item.type !== filterType) return false;
    return true;
  });

  const triggerRadarPulse = () => {
    setIsPinging(true);
    setTimeout(() => setIsPinging(false), 2000);
  };

  return (
    <div className="py-8 bg-[#F5F5F7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>Find My Network Simulation</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F]">
              Live Proximity Radar
            </h1>
            <p className="text-sm text-[#86868B] mt-1">
              Interactive beacon scanning across encrypted Bluetooth, AirTags, and community nodes.
            </p>
          </div>

          {/* Radar Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={triggerRadarPulse}
              className="px-4 py-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium shadow-xs transition-all flex items-center gap-1.5"
            >
              <Radio className={`w-3.5 h-3.5 ${isPinging ? 'animate-spin' : ''}`} />
              <span>{isPinging ? 'Broadcasting Ping...' : 'Scan Nearby Beacons'}</span>
            </button>

            {/* Type toggle */}
            <div className="inline-flex bg-white p-1 rounded-full border border-[#D2D2D7] shadow-xs text-xs">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 rounded-full transition-colors ${filterType === 'all' ? 'bg-[#1D1D1F] text-white' : 'text-[#86868B]'}`}
              >
                All
              </button>
              <button
                onClick={() => setFilterType('lost')}
                className={`px-3 py-1 rounded-full transition-colors ${filterType === 'lost' ? 'bg-[#FEF2F2] text-[#B91C1C] font-semibold' : 'text-[#86868B]'}`}
              >
                Lost
              </button>
              <button
                onClick={() => setFilterType('found')}
                className={`px-3 py-1 rounded-full transition-colors ${filterType === 'found' ? 'bg-[#F0FDF4] text-[#15803D] font-semibold' : 'text-[#86868B]'}`}
              >
                Found
              </button>
            </div>
          </div>
        </div>

        {/* Main Radar Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Radar Screen Visual (Apple Find My Dark Screen) */}
          <div className="lg:col-span-8 bg-neutral-950 rounded-apple-xl border border-neutral-800 shadow-2xl relative h-[480px] sm:h-[540px] overflow-hidden flex items-center justify-center">
            
            {/* Top Toolbar Overlay */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-xs text-neutral-400">
              <div className="flex items-center space-x-2 bg-neutral-900/80 apple-blur px-3 py-1.5 rounded-full border border-neutral-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-mono text-[11px] text-neutral-300">GEO-GRID: SAN FRANCISCO METRO</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[11px] bg-neutral-900/80 apple-blur px-3 py-1.5 rounded-full border border-neutral-800 font-mono text-neutral-400">
                  {filteredItems.length} BEACONS IN RANGE
                </span>
              </div>
            </div>

            {/* Radar Grid Concentric Circles with Range Labels */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* Range Circles */}
              <div className="w-32 h-32 rounded-full border border-neutral-800 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-neutral-600 bg-neutral-950 px-1">250m</span>
              </div>
              <div className="w-64 h-64 rounded-full border border-neutral-800/80 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-neutral-600 bg-neutral-950 px-1">500m</span>
              </div>
              <div className="w-96 h-96 rounded-full border border-neutral-800/60 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-neutral-600 bg-neutral-950 px-1">1000m</span>
              </div>
              <div className="w-[480px] h-[480px] rounded-full border border-neutral-800/40 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-neutral-600 bg-neutral-950 px-1">1500m</span>
              </div>

              {/* Angle Grids */}
              <div className="absolute w-full h-[1px] bg-neutral-800/40"></div>
              <div className="absolute h-full w-[1px] bg-neutral-800/40"></div>
              <div className="absolute w-full h-[1px] bg-neutral-800/20 rotate-45"></div>
              <div className="absolute w-full h-[1px] bg-neutral-800/20 -rotate-45"></div>
            </div>

            {/* Radar Sweep Animation */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className={`w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-transparent via-[#0071E3]/25 to-transparent origin-center ${isPinging ? 'animate-radar-spin' : 'animate-radar-spin'}`} style={{ animationDuration: isPinging ? '2.5s' : '9s' }}></div>
            </div>

            {/* Central Node (User GPS) */}
            <div className="relative z-20 flex flex-col items-center pointer-events-none">
              <div className="relative flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#0071E3]/20 animate-ping absolute"></div>
                <div className="w-5 h-5 rounded-full bg-[#0071E3] ring-4 ring-[#0071E3]/40 flex items-center justify-center shadow-lg shadow-[#0071E3]/60">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                </div>
              </div>
              <span className="text-[10px] text-white/90 font-medium mt-1.5 bg-neutral-900/80 px-2 py-0.5 rounded-full border border-neutral-800">
                You (Current Device)
              </span>
            </div>

            {/* Item Signal Nodes */}
            {filteredItems.map((item) => {
              const coords = item.coordinates || { x: 50, y: 50 };
              const isSelected = selectedRadarItem?.id === item.id;
              const isLost = item.type === 'lost';

              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedRadarItem(item)}
                  style={{
                    left: `${coords.x}%`,
                    top: `${coords.y}%`
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-300 group cursor-pointer focus:outline-none`}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Ring ping */}
                    <span 
                      className={`absolute w-8 h-8 rounded-full animate-ping opacity-70 ${
                        isLost ? 'bg-red-500' : 'bg-emerald-500'
                      }`}
                    />
                    
                    {/* Core node */}
                    <div 
                      className={`w-5 h-5 rounded-full border-2 border-white flex items-center justify-center shadow-lg transition-transform duration-200 ${
                        isSelected ? 'scale-125 ring-4 ring-white/50' : 'group-hover:scale-110'
                      } ${isLost ? 'bg-red-500' : 'bg-emerald-500'}`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                    </div>
                  </div>

                  {/* Node label */}
                  <div className={`mt-1.5 text-center transition-all ${
                    isSelected ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
                  }`}>
                    <span className="text-[10px] font-medium text-neutral-200 bg-neutral-900/90 px-2 py-0.5 rounded-md border border-neutral-700/80 whitespace-nowrap shadow-sm block max-w-[130px] truncate">
                      {item.title}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Bottom Status Ticker */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-[11px] text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  AIRTAG RELAY SYNCHRONIZED
                </span>
              </div>
              <span className="font-mono text-[10px] text-neutral-500 hidden sm:inline">
                LAT: 37.7749° N &bull; LON: 122.4194° W
              </span>
            </div>

          </div>

          {/* Right Sidebar: Selected Beacon Details Panel (Apple Find My Sheet) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            {selectedRadarItem ? (
              <div className="bg-white rounded-apple-xl border border-[#D2D2D7]/80 p-5 shadow-apple-card flex flex-col justify-between">
                <div>
                  {/* Top Status */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                      selectedRadarItem.type === 'lost'
                        ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                        : 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
                    }`}>
                      {selectedRadarItem.type === 'lost' ? 'Reported Lost' : 'Item Discovered'}
                    </span>
                    <span className="text-xs font-semibold text-[#0071E3] flex items-center gap-1">
                      <Navigation className="w-3.5 h-3.5" />
                      <span>{selectedRadarItem.distance || '240m away'}</span>
                    </span>
                  </div>

                  {/* Thumbnail */}
                  <div className="relative aspect-video rounded-apple overflow-hidden mb-4 bg-neutral-100 border border-[#D2D2D7]/60">
                    <img 
                      src={selectedRadarItem.images?.[0]} 
                      alt={selectedRadarItem.title} 
                      className="w-full h-full object-cover"
                    />
                    {selectedRadarItem.hasAirTag && (
                      <div className="absolute bottom-2 right-2 bg-white/95 apple-blur text-[#0071E3] text-[10px] font-semibold px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
                        <Radio className="w-3 h-3 animate-pulse" />
                        AirTag Found
                      </div>
                    )}
                  </div>

                  {/* Title & Category */}
                  <p className="text-[11px] font-medium text-[#86868B] uppercase tracking-wider">
                    {selectedRadarItem.brand} &bull; {selectedRadarItem.category}
                  </p>
                  <h3 className="text-lg font-bold text-[#1D1D1F] mt-0.5 leading-snug">
                    {selectedRadarItem.title}
                  </h3>

                  {/* Location & Time */}
                  <div className="mt-3 space-y-1.5 text-xs text-[#86868B]">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#0071E3] shrink-0" />
                      <span className="truncate">{selectedRadarItem.location}</span>
                    </div>
                    {selectedRadarItem.reward && (
                      <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 inline-block">
                        {selectedRadarItem.reward}
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-[#86868B] mt-3 line-clamp-3 leading-relaxed">
                    {selectedRadarItem.description}
                  </p>
                </div>

                {/* Inspect Action */}
                <div className="mt-5 pt-4 border-t border-[#D2D2D7]/50 flex gap-2">
                  <button
                    onClick={() => onSelectItem(selectedRadarItem)}
                    className="flex-1 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold shadow-xs transition flex items-center justify-center gap-1.5"
                  >
                    <span>Inspect &amp; Verify Item</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ) : (
              <div className="bg-white rounded-apple-xl border border-[#D2D2D7]/80 p-8 text-center text-[#86868B]">
                <Radio className="w-8 h-8 mx-auto text-[#0071E3] mb-2 animate-pulse" />
                <p className="text-xs font-medium">Select any beacon on the radar screen to inspect details.</p>
              </div>
            )}

            {/* Quick List of Nearby Detected Beacons */}
            <div className="bg-white rounded-apple-xl border border-[#D2D2D7]/80 p-4 shadow-apple-subtle">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] mb-3 flex items-center justify-between">
                <span>Nearby Beacons</span>
                <span className="text-[#86868B] font-normal">{filteredItems.length} active</span>
              </h4>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {filteredItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedRadarItem(item)}
                    className={`w-full text-left p-2 rounded-apple-sm transition-all flex items-center gap-2.5 ${
                      selectedRadarItem?.id === item.id 
                        ? 'bg-[#0071E3]/10 border border-[#0071E3]/40' 
                        : 'hover:bg-[#F5F5F7] border border-transparent'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 ${
                      item.type === 'lost' ? 'bg-red-500' : 'bg-emerald-500'
                    }`}></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#1D1D1F] truncate">{item.title}</p>
                      <p className="text-[10px] text-[#86868B] truncate">{item.location}</p>
                    </div>
                    <span className="text-[10px] text-[#86868B] shrink-0 font-medium">{item.distance || 'nearby'}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
