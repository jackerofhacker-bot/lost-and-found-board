import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Search, 
  PlusCircle, 
  Radio, 
  Menu, 
  X, 
  Sparkles,
  ShieldCheck,
  FolderHeart
} from 'lucide-react';

export default function Navbar({ 
  activeView, 
  setActiveView, 
  onOpenReport, 
  itemsCount,
  searchQuery,
  setSearchQuery
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'radar', label: 'Find My Radar', badge: 'Live' },
    { id: 'browse', label: 'Browse Items' },
    { id: 'my-items', label: 'My Reports' },
    { id: 'about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Top Apple Announcement Banner */}
      <div className="bg-[#1D1D1F] text-[#F5F5F7] text-xs py-2 px-4 text-center font-normal tracking-tight flex items-center justify-center space-x-2">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>Find My Lost Network v2.4 Active &bull; Zero-Knowledge Encrypted Item Reunification</span>
      </div>

      {/* Main Glassmorphic Navigation */}
      <nav 
        className={`w-full transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-[#F5F5F7]/85 apple-blur border-[#D2D2D7]/70 shadow-sm' 
            : 'bg-[#F5F5F7]/95 apple-blur-subtle border-[#D2D2D7]/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          {/* Brand Logo */}
          <button 
            onClick={() => { setActiveView('home'); setMobileMenuOpen(false); }}
            className="flex items-center space-x-2.5 text-[#1D1D1F] hover:opacity-85 transition group"
          >
            <div className="relative w-8 h-8 rounded-full bg-[#0071E3] flex items-center justify-center text-white shadow-sm overflow-hidden group-hover:scale-105 transition-transform">
              <Radio className="w-4 h-4 animate-pulse" />
              <div className="absolute inset-0 border border-white/30 rounded-full animate-ping opacity-25"></div>
            </div>
            <div className="text-left">
              <span className="text-base font-semibold tracking-tight text-[#1D1D1F] flex items-center gap-1">
                Find <span className="text-xs font-medium text-[#86868B] tracking-normal font-sans">Network</span>
              </span>
            </div>
          </button>

          {/* Center Navigation Links (Apple Clean Style) */}
          <div className="hidden md:flex items-center space-x-7 text-xs font-medium tracking-normal text-[#1D1D1F]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveView(link.id)}
                className={`relative py-1 transition-colors duration-200 flex items-center gap-1.5 ${
                  activeView === link.id 
                    ? 'text-[#0071E3] font-semibold' 
                    : 'text-[#1D1D1F]/80 hover:text-[#0071E3]'
                }`}
              >
                {link.label}
                {link.badge && (
                  <span className="bg-[#0071E3]/10 text-[#0071E3] text-[10px] px-1.5 py-0.5 rounded-full font-semibold">
                    {link.badge}
                  </span>
                )}
                {activeView === link.id && (
                  <span className="absolute bottom-[-16px] left-0 right-0 h-[2px] bg-[#0071E3] rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Quick search input */}
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search MacBook, AirTag, keys..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeView !== 'browse') setActiveView('browse');
                }}
                className="w-48 focus:w-64 transition-all duration-300 text-xs bg-white/90 border border-[#D2D2D7] rounded-full pl-8 pr-3 py-1.5 text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:border-[#0071E3]"
              />
            </div>

            {/* Report Actions */}
            <button
              onClick={() => onOpenReport('lost')}
              className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] border border-[#FECACA] transition-all flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Report Lost
            </button>

            <button
              onClick={() => onOpenReport('found')}
              className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white shadow-sm transition-all flex items-center gap-1 hover:shadow"
            >
              <Compass className="w-3.5 h-3.5" />
              I Found Something
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => onOpenReport('lost')}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#0071E3] text-white"
            >
              Report
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-[#1D1D1F] hover:bg-black/5"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#D2D2D7] bg-[#F5F5F7] px-4 pt-3 pb-6 space-y-3 apple-blur animate-in fade-in duration-200">
            <div className="mb-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#86868B] absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search all items..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveView('browse');
                  }}
                  className="w-full text-sm bg-white border border-[#D2D2D7] rounded-xl pl-9 pr-3 py-2 text-[#1D1D1F] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveView(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-sm py-2 px-3 rounded-lg flex items-center justify-between ${
                    activeView === link.id
                      ? 'bg-white text-[#0071E3] font-semibold shadow-xs'
                      : 'text-[#1D1D1F] hover:bg-white/50'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[10px] bg-[#0071E3]/10 text-[#0071E3] px-2 py-0.5 rounded-full font-bold">
                      {link.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#D2D2D7] flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenReport('lost');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center text-xs font-medium py-2.5 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]"
              >
                Report Lost Item
              </button>
              <button
                onClick={() => {
                  onOpenReport('found');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center text-xs font-medium py-2.5 rounded-xl bg-[#0071E3] text-white font-medium"
              >
                Report Found Item
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
