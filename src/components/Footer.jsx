import React from 'react';
import { Radio, ShieldCheck, Heart } from 'lucide-react';

export default function Footer({ setActiveView, onOpenReport }) {
  return (
    <footer className="bg-[#F5F5F7] border-t border-[#D2D2D7] text-[#86868B] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Apple Style Legal & Privacy Notice */}
        <div className="pb-8 border-b border-[#D2D2D7]/60 space-y-2 text-[11px] leading-relaxed text-[#86868B]">
          <p>
            * Proximity radar distance estimation is based on simulated Bluetooth Low Energy (BLE) and encrypted AirTag beacons within participating regional perimeters. 
            Reunification rates are calculated based on active community handovers across participating transit stations, campuses, and municipal centers.
          </p>
          <p>
            Zero-Knowledge Verification ensures that claimant responses are matched without exposing private personal identifiers to unverified third parties. 
            All trademarks, logos, and brand names are the property of their respective owners.
          </p>
        </div>

        {/* Directory Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          <div>
            <h4 className="font-semibold text-[#1D1D1F] text-xs mb-3">Explore Network</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveView('home')} className="hover:text-[#1D1D1F] transition">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('radar')} className="hover:text-[#1D1D1F] transition">
                  Find My Radar Map
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('browse')} className="hover:text-[#1D1D1F] transition">
                  Directory &amp; Catalog
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('my-items')} className="hover:text-[#1D1D1F] transition">
                  My Reports Vault
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1D1D1F] text-xs mb-3">Reunification Actions</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onOpenReport('lost')} className="hover:text-[#1D1D1F] transition">
                  Report a Lost Item
                </button>
              </li>
              <li>
                <button onClick={() => onOpenReport('found')} className="hover:text-[#1D1D1F] transition">
                  Report Found Property
                </button>
              </li>
              <li>
                <span className="text-[#86868B]/70">AirTag Relaying</span>
              </li>
              <li>
                <span className="text-[#86868B]/70">Serial Registry</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1D1D1F] text-xs mb-3">Privacy &amp; Trust</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveView('about')} className="hover:text-[#1D1D1F] transition">
                  Privacy Architecture
                </button>
              </li>
              <li>
                <span className="text-[#86868B]/70">Zero-Knowledge Verification</span>
              </li>
              <li>
                <span className="text-[#86868B]/70">Safe Vault Drop-offs</span>
              </li>
              <li>
                <span className="text-[#86868B]/70">Community Guidelines</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1D1D1F] text-xs mb-3">Find Platform</h4>
            <p className="text-[11px] text-[#86868B] leading-relaxed mb-3">
              Inspired by Apple's design language and Find My ecosystem. Built for seamless community reunification.
            </p>
            <div className="flex items-center space-x-1.5 text-[11px] text-[#1D1D1F] font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>All Systems Operational</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Fine Print */}
        <div className="pt-6 border-t border-[#D2D2D7]/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#86868B] gap-4">
          <div className="flex items-center space-x-2">
            <Radio className="w-3.5 h-3.5 text-[#0071E3]" />
            <span>&copy; {new Date().getFullYear()} Find Network Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="hover:text-[#1D1D1F] cursor-pointer">Privacy Policy</span>
            <span>&bull;</span>
            <span className="hover:text-[#1D1D1F] cursor-pointer">Terms of Use</span>
            <span>&bull;</span>
            <span className="hover:text-[#1D1D1F] cursor-pointer">Legal &amp; Compliance</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
