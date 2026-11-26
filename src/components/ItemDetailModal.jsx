import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  Radio, 
  Share2, 
  CheckCircle2, 
  MessageSquare, 
  Clock, 
  Award,
  Lock,
  Sparkles,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function ItemDetailModal({ item, onClose, onStartClaim, onReunite }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);

  if (!item) return null;

  const isLost = item.type === 'lost';
  const isReunited = item.status === 'reunited';

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/40 apple-blur animate-in fade-in duration-200">
      
      {/* Background click to close */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Modal Container (Apple Sheet Design) */}
      <div className="relative w-full max-w-3xl bg-white rounded-apple-xl border border-[#D2D2D7]/80 shadow-apple-modal overflow-hidden z-10 my-8">
        
        {/* Top Header Bar */}
        <div className="px-6 py-4 border-b border-[#D2D2D7]/60 flex items-center justify-between bg-[#F5F5F7]/80 apple-blur-subtle">
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
              isLost
                ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                : 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isLost ? 'bg-[#B91C1C]' : 'bg-[#15803D]'}`}></span>
              {isLost ? 'Official Lost Item Report' : 'Found & Handed In Item'}
            </span>

            {isReunited && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-neutral-900 text-white">
                Reunited
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/5 transition"
              title="Share item link"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/5 transition"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
          
          {/* Main Visual Photo Gallery */}
          <div className="relative aspect-video rounded-apple overflow-hidden bg-[#F5F5F7] border border-[#D2D2D7]/60">
            <img 
              src={item.images?.[activeImageIndex] || item.images?.[0]} 
              alt={item.title} 
              className="w-full h-full object-cover"
            />

            {/* Gallery pagination if multiple images */}
            {item.images && item.images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/40 apple-blur px-2.5 py-1 rounded-full">
                {item.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeImageIndex === idx ? 'bg-white scale-125' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* AirTag / Serial overlay badge */}
            <div className="absolute top-3 left-3 flex gap-2">
              {item.hasAirTag && (
                <span className="bg-white/95 apple-blur text-[#0071E3] text-xs font-semibold px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  AirTag Beacon Active
                </span>
              )}
              {item.serialMasked && (
                <span className="bg-neutral-900/85 apple-blur text-white text-xs font-mono px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Serial: {item.serialMasked}
                </span>
              )}
            </div>
          </div>

          {/* Title & Core Meta */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#86868B] uppercase tracking-wider">
                {item.brand} &bull; {item.category}
              </span>
              {item.reward && (
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  {item.reward}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight mt-1">
              {item.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[#86868B]">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0071E3]" />
                <span className="text-[#1D1D1F] font-medium">{item.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Reported on {new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{item.distance || '150m nearby'}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-[#F5F5F7] p-4 rounded-apple border border-[#D2D2D7]/60">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] mb-2">
              Item Details &amp; Circumstances
            </h4>
            <p className="text-sm text-[#1D1D1F] leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </div>

          {/* Apple Timeline Breakdown */}
          {item.timeline && item.timeline.length > 0 && (
            <div className="pt-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] mb-3">
                Tracking &amp; Status Timeline
              </h4>
              <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1.5px] before:bg-[#D2D2D7]">
                {item.timeline.map((step, idx) => (
                  <div key={idx} className="relative pl-8">
                    <div className="absolute left-[7.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#0071E3] ring-4 ring-white"></div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-semibold text-[#1D1D1F]">{step.step}</span>
                      <span className="text-[11px] text-[#86868B] font-mono">{step.time}</span>
                    </div>
                    <p className="text-xs text-[#86868B] mt-0.5">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security & Verification Callout (Apple Find My challenge) */}
          <div className="p-4 rounded-apple bg-amber-50/70 border border-amber-200/80 flex items-start gap-3">
            <Lock className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
            <div className="text-xs">
              <p className="font-semibold text-amber-900">Zero-Knowledge Ownership Challenge</p>
              <p className="text-amber-800/80 mt-0.5 leading-relaxed">
                To prevent fraudulent claims, the reporter has configured a private verification question:
                <br />
                <em className="font-medium text-amber-950">"{item.verificationQuestion || 'What identifying mark or serial number is inside?'}"</em>
              </p>
            </div>
          </div>

        </div>

        {/* Modal Actions Footer */}
        <div className="px-6 py-4 bg-[#F5F5F7] border-t border-[#D2D2D7]/70 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#86868B]">
            Logged contact: <span className="font-medium text-[#1D1D1F]">{item.contactName || 'Verified Community Member'}</span>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            {isReunited ? (
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 border border-emerald-300 px-4 py-2 rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Successfully Reunited
              </span>
            ) : (
              <>
                <button
                  onClick={() => onReunite(item.id)}
                  className="px-4 py-2 rounded-full bg-white hover:bg-neutral-50 text-xs font-semibold text-emerald-700 border border-emerald-300 transition"
                >
                  Mark as Reunited
                </button>

                <button
                  onClick={() => onStartClaim(item)}
                  className="flex-1 sm:flex-none px-6 py-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold shadow-xs transition flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isLost ? "I Have This Item" : "Claim as My Item"}</span>
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
