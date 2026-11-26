import React, { useState } from 'react';
import { 
  X, 
  PlusCircle, 
  Upload, 
  MapPin, 
  Radio, 
  ShieldCheck, 
  Calendar, 
  CheckCircle2, 
  Sparkles,
  Award,
  Image as ImageIcon
} from 'lucide-react';
import { CATEGORIES } from '../data/mockItems';
import confetti from 'canvas-confetti';

const PRESET_IMAGES = [
  { label: 'MacBook Pro', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80' },
  { label: 'AirPods Pro', url: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Apple Watch', url: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Keys & AirTag', url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Wallet', url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Luggage Suitcase', url: 'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Camera', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Eyewear Glasses', url: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1200&q=80' },
];

export default function ReportModal({ initialType = 'lost', onClose, onSubmitItem }) {
  const [type, setType] = useState(initialType);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [brand, setBrand] = useState('Apple');
  const [model, setModel] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState('');
  const [hasAirTag, setHasAirTag] = useState(false);
  const [serialNumber, setSerialNumber] = useState('');
  const [reward, setReward] = useState('');
  const [verificationQuestion, setVerificationQuestion] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [selectedImageUrl, setSelectedImageUrl] = useState(PRESET_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const finalImage = customImageUrl.trim() || selectedImageUrl;

    const newItem = {
      type,
      title: title.trim(),
      category,
      brand: brand.trim(),
      model: model.trim(),
      location: location.trim(),
      date,
      description: description.trim(),
      hasAirTag,
      hasSerial: Boolean(serialNumber.trim()),
      serialMasked: serialNumber.trim() ? `${serialNumber.slice(0, 4)}••••••${serialNumber.slice(-2)}` : null,
      reward: reward.trim() ? (reward.startsWith('$') ? reward.trim() : `$${reward.trim()} Reward`) : null,
      verificationQuestion: verificationQuestion.trim() || 'What identifying mark or characteristic proves ownership?',
      contactName: contactName.trim() || 'Verified Finder',
      contactEmail: contactEmail.trim() || 'privacy-relay@find.apple.com',
      images: [finalImage]
    };

    // Confetti burst
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.5 }
    });

    setTimeout(() => {
      onSubmitItem(newItem);
      setIsSubmitting(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/45 apple-blur animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose}></div>

      <div className="relative w-full max-w-2xl bg-white rounded-apple-xl border border-[#D2D2D7]/80 shadow-apple-modal overflow-hidden z-10 my-8">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D2D2D7]/60 flex items-center justify-between bg-[#F5F5F7]/80 apple-blur-subtle">
          <div>
            <h3 className="text-base font-bold text-[#1D1D1F]">
              {type === 'lost' ? 'File a Lost Item Report' : 'Register a Found Item'}
            </h3>
            <p className="text-xs text-[#86868B]">
              Integrated with the zero-knowledge Find Network.
            </p>
          </div>

          <button 
            onClick={onClose} 
            className="p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/5 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 max-h-[80vh] overflow-y-auto space-y-5 text-xs">
          
          {/* Segmented Control for Lost vs Found */}
          <div>
            <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
              Report Category
            </label>
            <div className="grid grid-cols-2 gap-2 bg-[#F5F5F7] p-1 rounded-apple-sm border border-[#D2D2D7]">
              <button
                type="button"
                onClick={() => setType('lost')}
                className={`py-2 rounded-lg font-semibold text-xs transition-all ${
                  type === 'lost'
                    ? 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] shadow-xs'
                    : 'text-[#86868B] hover:text-[#1D1D1F]'
                }`}
              >
                I Lost Something
              </button>
              <button
                type="button"
                onClick={() => setType('found')}
                className={`py-2 rounded-lg font-semibold text-xs transition-all ${
                  type === 'found'
                    ? 'bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0] shadow-xs'
                    : 'text-[#86868B] hover:text-[#1D1D1F]'
                }`}
              >
                I Found Something
              </button>
            </div>
          </div>

          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#1D1D1F] mb-1">
                Item Title / Model <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 15-inch MacBook Air (Starlight)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            <div>
              <label className="block font-medium text-[#1D1D1F] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              >
                {CATEGORIES.filter(c => c !== "All Items").map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Brand & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-[#1D1D1F] mb-1">Brand / Maker</label>
              <input
                type="text"
                placeholder="Apple, Sony, Rimowa..."
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-medium text-[#1D1D1F] mb-1">
                Exact Location Discovered / Lost <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-[#0071E3] absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  placeholder="e.g. SFO Terminal 2 Gate 42, or Main Quad Cafe"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl pl-9 pr-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium text-[#1D1D1F] mb-1">
              Detailed Description &amp; Identifying Context <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows="3"
              placeholder="Describe color, scratches, stickers, accessories, sleeve case, or circumstances..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl p-3 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
            />
          </div>

          {/* Image Selection Presets / Custom URL */}
          <div>
            <label className="block font-medium text-[#1D1D1F] mb-1.5 flex items-center justify-between">
              <span>Item Photograph (Choose Preset or Enter URL)</span>
              <span className="text-[#86868B] font-normal text-[11px]">High-resolution catalog preview</span>
            </label>
            
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-2">
              {PRESET_IMAGES.map((preset, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => {
                    setSelectedImageUrl(preset.url);
                    setCustomImageUrl('');
                  }}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImageUrl === preset.url && !customImageUrl
                      ? 'border-[#0071E3] ring-2 ring-[#0071E3]/20 scale-105'
                      : 'border-transparent hover:opacity-90 opacity-60'
                  }`}
                  title={preset.label}
                >
                  <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <input
              type="url"
              placeholder="Or paste custom image URL (Unsplash, imgur, etc.)..."
              value={customImageUrl}
              onChange={(e) => setCustomImageUrl(e.target.value)}
              className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-1.5 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
            />
          </div>

          {/* AirTag, Serial, Reward row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="flex items-center space-x-2 bg-[#F5F5F7] p-2.5 rounded-xl border border-[#D2D2D7]">
              <input
                type="checkbox"
                id="airtag-check"
                checked={hasAirTag}
                onChange={(e) => setHasAirTag(e.target.checked)}
                className="rounded border-[#D2D2D7] text-[#0071E3] focus:ring-[#0071E3]"
              />
              <label htmlFor="airtag-check" className="font-medium text-[#1D1D1F] cursor-pointer flex items-center gap-1">
                <Radio className="w-3.5 h-3.5 text-[#0071E3]" />
                <span>AirTag Attached</span>
              </label>
            </div>

            <div>
              <input
                type="text"
                placeholder="Serial Number (Masked)"
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            {type === 'lost' && (
              <div>
                <input
                  type="text"
                  placeholder="Reward (e.g. $100)"
                  value={reward}
                  onChange={(e) => setReward(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                />
              </div>
            )}
          </div>

          {/* Secret Verification Question */}
          <div className="p-3.5 rounded-apple-sm bg-neutral-50 border border-[#D2D2D7] space-y-1.5">
            <label className="block font-semibold text-[#1D1D1F]">
              Secret Ownership Verification Challenge <span className="text-red-500">*</span>
            </label>
            <p className="text-[11px] text-[#86868B]">
              A private question that only the true owner would know to claim this item safely.
            </p>
            <input
              type="text"
              required
              placeholder="e.g. What quote or sticker is on the back? What initials are engraved?"
              value={verificationQuestion}
              onChange={(e) => setVerificationQuestion(e.target.value)}
              className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
            />
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#1D1D1F] mb-1">Your Name</label>
              <input
                type="text"
                placeholder="Marcus Sterling"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#1D1D1F] mb-1">Encrypted Relay Email / Apple ID</label>
              <input
                type="email"
                placeholder="user@icloud.com"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#D2D2D7]/60 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-semibold text-[#86868B] hover:text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold shadow-xs transition"
            >
              {isSubmitting ? 'Registering...' : (type === 'lost' ? 'Publish Lost Item Report' : 'Publish Found Item')}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
