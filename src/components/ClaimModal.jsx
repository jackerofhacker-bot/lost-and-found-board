import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, AlertCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ClaimModal({ item, onClose, onSuccess }) {
  const [answer, setAnswer] = useState('');
  const [claimantName, setClaimantName] = useState('');
  const [claimantContact, setClaimantContact] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!item) return null;

  const isLost = item.type === 'lost';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!answer.trim()) {
      setError('Please provide an answer to the verification question.');
      return;
    }
    if (!claimantName.trim() || !claimantContact.trim()) {
      setError('Please enter your name and contact information.');
      return;
    }

    // Trigger Apple celebratory confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });

    setSubmitted(true);
    setTimeout(() => {
      onSuccess(item.id, `Claim filed by ${claimantName}. Answer provided: "${answer}". Contact: ${claimantContact}`);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 apple-blur animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose}></div>

      <div className="relative w-full max-w-lg bg-white rounded-apple-xl border border-[#D2D2D7]/80 shadow-apple-modal overflow-hidden z-10">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D2D2D7]/60 flex items-center justify-between bg-[#F5F5F7]/80 apple-blur-subtle">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-[#0071E3]/10 flex items-center justify-center text-[#0071E3]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-semibold text-[#1D1D1F]">
              {isLost ? "I Found & Have This Item" : "Ownership Verification Claim"}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/5 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          /* Success Screen */
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center mx-auto text-[#15803D]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#1D1D1F]">Claim Transmitted Securely</h3>
            <p className="text-xs text-[#86868B] max-w-sm mx-auto leading-relaxed">
              Your response has been forwarded to the listing owner through Apple zero-knowledge relay. Once verified, you will receive an encrypted direct communication link.
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-full bg-[#0071E3] text-white text-xs font-semibold shadow-xs"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Claim Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            
            {/* Target Item Snapshot */}
            <div className="flex items-center gap-3 p-3 rounded-apple-sm bg-[#F5F5F7] border border-[#D2D2D7]/60">
              <img 
                src={item.images?.[0]} 
                alt={item.title} 
                className="w-12 h-12 rounded-lg object-cover border border-[#D2D2D7]/60" 
              />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#1D1D1F] truncate">{item.title}</p>
                <p className="text-[11px] text-[#86868B] truncate">{item.location}</p>
              </div>
            </div>

            {/* Secret Verification Challenge Box */}
            <div className="p-3.5 rounded-apple-sm bg-amber-50 border border-amber-200/90 space-y-1.5">
              <div className="flex items-center gap-1.5 text-amber-900 font-semibold text-[11px]">
                <Lock className="w-3.5 h-3.5 text-amber-700" />
                <span>Security Verification Question</span>
              </div>
              <p className="text-amber-950 font-medium text-xs">
                "{item.verificationQuestion || 'What identifying marks, engraving or contents prove ownership?'}"
              </p>
            </div>

            {error && (
              <div className="p-2.5 rounded-lg bg-red-50 text-red-700 border border-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block font-medium text-[#1D1D1F] mb-1">
                Your Answer / Identifying Proof <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows="2"
                placeholder="Enter the specific answer only the true owner or finder would know..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl p-2.5 text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 focus:border-[#0071E3]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-[#1D1D1F] mb-1">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Rivera"
                  value={claimantName}
                  onChange={(e) => setClaimantName(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#1D1D1F] mb-1">
                  Email or Apple ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@icloud.com"
                  value={claimantContact}
                  onChange={(e) => setClaimantContact(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-[#1D1D1F] mb-1">
                Additional Notes / Handover Location Preference (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., Safe handover at campus security desk or public police lobby"
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-[#D2D2D7]/60 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-semibold text-[#86868B] hover:text-[#1D1D1F] hover:bg-[#F5F5F7]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold shadow-xs transition"
              >
                Submit Claim for Verification
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
