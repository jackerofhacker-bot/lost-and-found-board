import React, { useState } from 'react';
import { 
  FolderHeart, 
  PlusCircle, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Radio, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  RotateCcw
} from 'lucide-react';

export default function MyItemsView({ items, onSelectItem, onOpenReport, onResetDefaults }) {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="py-12 bg-[#F5F5F7] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-8 border-b border-[#D2D2D7]/60 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
              <FolderHeart className="w-3.5 h-3.5" />
              <span>Personal Tracking Vault</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F]">
              My Reports &amp; Claims
            </h1>
            <p className="text-sm text-[#86868B] mt-1">
              Manage your filed items, inspect incoming ownership verification claims, and update status.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onOpenReport('lost')}
              className="px-4 py-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold shadow-xs transition flex items-center gap-1.5"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>File New Report</span>
            </button>
            <button
              onClick={onResetDefaults}
              title="Reset items to default demonstration dataset"
              className="px-3 py-2 rounded-full bg-white hover:bg-neutral-50 text-[#86868B] hover:text-[#1D1D1F] border border-[#D2D2D7] text-xs transition flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-5 rounded-apple border border-[#D2D2D7]/80 shadow-apple-subtle">
            <span className="text-xs font-semibold text-[#86868B] uppercase tracking-wide">Total Logged Items</span>
            <div className="text-3xl font-extrabold text-[#1D1D1F] mt-1">{items.length}</div>
            <span className="text-[11px] text-[#86868B]">Indexed across Find network</span>
          </div>

          <div className="bg-white p-5 rounded-apple border border-[#D2D2D7]/80 shadow-apple-subtle">
            <span className="text-xs font-semibold text-[#15803D] uppercase tracking-wide">Active Beacons</span>
            <div className="text-3xl font-extrabold text-[#15803D] mt-1">
              {items.filter(i => i.status !== 'reunited').length}
            </div>
            <span className="text-[11px] text-[#86868B]">Currently receiving pings</span>
          </div>

          <div className="bg-white p-5 rounded-apple border border-[#D2D2D7]/80 shadow-apple-subtle">
            <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-wide">Successfully Reunited</span>
            <div className="text-3xl font-extrabold text-[#0071E3] mt-1">
              {items.filter(i => i.status === 'reunited').length}
            </div>
            <span className="text-[11px] text-[#86868B]">Verified ownership handoffs</span>
          </div>
        </div>

        {/* Items List Table */}
        <div className="bg-white rounded-apple-xl border border-[#D2D2D7]/80 shadow-apple-subtle overflow-hidden">
          <div className="px-6 py-4 border-b border-[#D2D2D7]/60 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1D1D1F]">All Items in Your Session</h3>
            <span className="text-xs text-[#86868B]">Click any item to view timeline &amp; verification details</span>
          </div>

          <div className="divide-y divide-[#D2D2D7]/50">
            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="p-4 sm:p-5 hover:bg-[#F5F5F7] transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.images?.[0]}
                    alt={item.title}
                    className="w-14 h-14 rounded-apple-sm object-cover border border-[#D2D2D7]/60 shrink-0 group-hover:scale-105 transition-transform"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        item.type === 'lost'
                          ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                          : 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
                      }`}>
                        {item.type === 'lost' ? 'Lost' : 'Found'}
                      </span>
                      {item.status === 'reunited' && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-900 text-white">
                          Reunited
                        </span>
                      )}
                      <span className="text-[11px] text-[#86868B] font-medium">{item.category}</span>
                    </div>

                    <h4 className="text-sm font-semibold text-[#1D1D1F] mt-1 group-hover:text-[#0071E3] transition-colors">
                      {item.title}
                    </h4>

                    <div className="flex items-center gap-3 text-xs text-[#86868B] mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#0071E3]" />
                        <span>{item.location}</span>
                      </span>
                      {item.hasAirTag && (
                        <span className="text-[#0071E3] font-medium text-[11px] flex items-center gap-0.5">
                          <Radio className="w-3 h-3 animate-pulse" />
                          AirTag Active
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-xs font-semibold text-[#1D1D1F] block">
                      {item.reward || 'No Bounty'}
                    </span>
                    <span className="text-[11px] text-[#86868B]">
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#86868B] group-hover:text-[#0071E3] transition-colors" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
