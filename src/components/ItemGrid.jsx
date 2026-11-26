import React, { useState, useMemo } from 'react';
import ItemCard from './ItemCard';
import { CATEGORIES } from '../data/mockItems';
import { 
  Search, 
  Filter, 
  Compass, 
  PlusCircle, 
  CheckCircle2, 
  SlidersHorizontal,
  X,
  Radio,
  MapPin,
  Sparkles
} from 'lucide-react';

export default function ItemGrid({ 
  items, 
  onSelectItem, 
  onOpenReport,
  searchQuery,
  setSearchQuery,
  onOpenRadar
}) {
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  const [typeFilter, setTypeFilter] = useState("all"); // "all" | "lost" | "found"
  const [statusFilter, setStatusFilter] = useState("active"); // "all" | "active" | "reunited"
  const [sortBy, setSortBy] = useState("newest"); // "newest" | "reward"

  // Filter and sort items
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Search text
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesDesc = item.description?.toLowerCase().includes(query);
        const matchesLoc = item.location?.toLowerCase().includes(query);
        const matchesBrand = item.brand?.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesLoc && !matchesBrand) {
          return false;
        }
      }

      // Type filter (Lost / Found)
      if (typeFilter !== 'all' && item.type !== typeFilter) {
        return false;
      }

      // Status filter
      if (statusFilter !== 'all') {
        if (statusFilter === 'active' && item.status === 'reunited') return false;
        if (statusFilter === 'reunited' && item.status !== 'reunited') return false;
      }

      // Category filter
      if (selectedCategory !== "All Items" && item.category !== selectedCategory) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'reward') {
        const rewardA = a.reward ? 1 : 0;
        const rewardB = b.reward ? 1 : 0;
        return rewardB - rewardA;
      }
      // Default: newest
      return new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date);
    });
  }, [items, searchQuery, typeFilter, statusFilter, selectedCategory, sortBy]);

  // Counts
  const lostCount = items.filter(i => i.type === 'lost' && i.status !== 'reunited').length;
  const foundCount = items.filter(i => i.type === 'found' && i.status !== 'reunited').length;
  const reunitedCount = items.filter(i => i.status === 'reunited').length;

  return (
    <section className="py-12 bg-[#F5F5F7] min-h-[700px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Catalog &amp; Directory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D1D1F]">
              Browse All Registered Items
            </h2>
            <p className="text-sm text-[#86868B] mt-1">
              Real-time directory of lost and discovered personal valuables.
            </p>
          </div>

          {/* Quick Filter Segmented Control (Apple Segments) */}
          <div className="inline-flex bg-white/90 p-1 rounded-full border border-[#D2D2D7] shadow-apple-subtle">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                typeFilter === 'all'
                  ? 'bg-[#1D1D1F] text-white shadow-xs'
                  : 'text-[#86868B] hover:text-[#1D1D1F]'
              }`}
            >
              All Items ({items.length})
            </button>
            <button
              onClick={() => setTypeFilter('lost')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                typeFilter === 'lost'
                  ? 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] font-semibold'
                  : 'text-[#86868B] hover:text-[#B91C1C]'
              }`}
            >
              Lost ({lostCount})
            </button>
            <button
              onClick={() => setTypeFilter('found')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                typeFilter === 'found'
                  ? 'bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0] font-semibold'
                  : 'text-[#86868B] hover:text-[#15803D]'
              }`}
            >
              Found ({foundCount})
            </button>
          </div>
        </div>

        {/* Filter Toolbar: Search Bar + Sort + Category Pills */}
        <div className="bg-white rounded-apple border border-[#D2D2D7]/80 p-4 mb-8 shadow-apple-subtle space-y-4">
          
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#86868B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by keywords, serial, brand, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs sm:text-sm bg-[#F5F5F7] border border-[#D2D2D7]/80 rounded-xl pl-10 pr-9 py-2.5 text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 focus:border-[#0071E3] transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#86868B] hover:text-[#1D1D1F]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort & Status Selectors */}
            <div className="flex items-center gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs bg-[#F5F5F7] border border-[#D2D2D7]/80 rounded-xl px-3 py-2.5 text-[#1D1D1F] font-medium focus:outline-none focus:border-[#0071E3]"
              >
                <option value="active">Active Only</option>
                <option value="all">Active &amp; Reunited</option>
                <option value="reunited">Reunited Only</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs bg-[#F5F5F7] border border-[#D2D2D7]/80 rounded-xl px-3 py-2.5 text-[#1D1D1F] font-medium focus:outline-none focus:border-[#0071E3]"
              >
                <option value="newest">Sort: Most Recent</option>
                <option value="reward">Sort: Reward Bounty</option>
              </select>

              <button
                onClick={onOpenRadar}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded-xl bg-[#0071E3]/10 text-[#0071E3] hover:bg-[#0071E3]/15 transition"
              >
                <Radio className="w-3.5 h-3.5" />
                <span>Radar View</span>
              </button>
            </div>
          </div>

          {/* Horizontal Scrolling Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0071E3] text-white shadow-xs'
                    : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-5 px-1 text-xs text-[#86868B]">
          <span>
            Showing <strong className="text-[#1D1D1F]">{filteredItems.length}</strong> {filteredItems.length === 1 ? 'item' : 'items'}
            {searchQuery && ` matching "${searchQuery}"`}
            {selectedCategory !== 'All Items' && ` in ${selectedCategory}`}
          </span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Live Sync Active</span>
          </div>
        </div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <ItemCard 
                key={item.id} 
                item={item} 
                onSelect={onSelectItem} 
              />
            ))}
          </div>
        ) : (
          /* Empty State (Apple-grade) */
          <div className="bg-white rounded-apple-xl border border-[#D2D2D7]/80 p-12 text-center max-w-lg mx-auto shadow-apple-subtle my-8">
            <div className="w-16 h-16 rounded-full bg-[#F5F5F7] flex items-center justify-center mx-auto mb-4 text-[#86868B]">
              <Search className="w-8 h-8 stroke-1" />
            </div>
            <h3 className="text-lg font-bold text-[#1D1D1F] mb-1">No items matched your filters</h3>
            <p className="text-xs text-[#86868B] mb-6 leading-relaxed">
              We couldn't find any lost or found items matching your search criteria. Try broadening your keywords or report a new item.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Items');
                  setTypeFilter('all');
                  setStatusFilter('active');
                }}
                className="w-full sm:w-auto px-4 py-2 text-xs font-semibold rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] transition"
              >
                Reset All Filters
              </button>
              <button
                onClick={() => onOpenReport('lost')}
                className="w-full sm:w-auto px-5 py-2 text-xs font-semibold rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white shadow-xs transition"
              >
                Report Missing Item
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
