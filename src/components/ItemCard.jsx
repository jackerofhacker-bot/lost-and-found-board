import React from 'react';
import { MapPin, Calendar, Radio, ShieldCheck, ChevronRight, Award } from 'lucide-react';

export default function ItemCard({ item, onSelect }) {
  const isLost = item.type === 'lost';
  const isReunited = item.status === 'reunited';

  // Format date
  const formattedDate = new Date(item.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  return (
    <div 
      onClick={() => onSelect(item)}
      className="group bg-white rounded-apple border border-[#D2D2D7]/70 hover:border-[#0071E3]/80 shadow-apple-subtle hover:shadow-apple-card-hover transition-all duration-300 flex flex-col overflow-hidden cursor-pointer transform hover:-translate-y-1"
    >
      {/* Image Container with Apple Aspect Ratio */}
      <div className="relative aspect-[4/3] w-full bg-[#F5F5F7] overflow-hidden">
        <img 
          src={item.images?.[0] || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'} 
          alt={item.title} 
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Status Tag (Apple Soft Red / Soft Green / Soft Gray) */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {isReunited ? (
            <span className="inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-neutral-900 text-white shadow-xs">
              Reunited
            </span>
          ) : (
            <span className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full border shadow-xs ${
              isLost 
                ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]' 
                : 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isLost ? 'bg-[#B91C1C]' : 'bg-[#15803D]'}`}></span>
              {isLost ? 'Lost Item' : 'Found Item'}
            </span>
          )}

          {item.reward && (
            <span className="inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              <Award className="w-3 h-3 mr-1" />
              {item.reward}
            </span>
          )}
        </div>

        {/* Category Pill on top right */}
        <div className="absolute top-3 right-3">
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/90 apple-blur-subtle text-[#1D1D1F] border border-[#D2D2D7]/60 shadow-xs">
            {item.category}
          </span>
        </div>

        {/* Proximity / AirTag badge */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {item.hasAirTag && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/95 apple-blur text-[#0071E3] shadow-xs">
              <Radio className="w-3 h-3 animate-pulse" />
              AirTag Active
            </span>
          )}
          {item.hasSerial && (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-neutral-900/80 apple-blur text-white shadow-xs ml-auto">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              Serial Verified
            </span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Model subtitle */}
          <p className="text-[11px] font-medium text-[#86868B] uppercase tracking-wide">
            {item.brand ? `${item.brand} • ${item.model || ''}` : item.category}
          </p>

          {/* Title */}
          <h3 className="text-base font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors leading-snug mt-1 line-clamp-1">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-[#86868B] mt-1.5 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Meta details footer */}
        <div className="mt-4 pt-3.5 border-t border-[#D2D2D7]/50 flex items-center justify-between text-xs text-[#86868B]">
          <div className="flex items-center gap-1 truncate max-w-[65%]">
            <MapPin className="w-3.5 h-3.5 text-[#0071E3] shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] shrink-0">
            <Calendar className="w-3 h-3" />
            <span>{formattedDate}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
