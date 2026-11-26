import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBanner from './components/StatsBanner';
import ItemGrid from './components/ItemGrid';
import FindMyRadarView from './components/FindMyRadarView';
import ItemDetailModal from './components/ItemDetailModal';
import ReportModal from './components/ReportModal';
import ClaimModal from './components/ClaimModal';
import MyItemsView from './components/MyItemsView';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import { itemsService } from './services/supabase';
import { CheckCircle2, AlertCircle, Radio, X } from 'lucide-react';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState('home'); // home, radar, browse, my-items, about
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [selectedItem, setSelectedItem] = useState(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportInitialType, setReportInitialType] = useState('lost');
  const [claimModalItem, setClaimModalItem] = useState(null);

  // Toast notifications
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // Load items on initial mount
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await itemsService.getItems();
      setItems(data);
    } catch (err) {
      console.error('Failed to load items:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenReport = (type = 'lost') => {
    setReportInitialType(type);
    setReportModalOpen(true);
  };

  const handleCreateItem = async (newItemData) => {
    try {
      const created = await itemsService.createItem(newItemData);
      setItems(prev => [created, ...prev]);
      showToast(`Item "${created.title}" successfully registered on the Find Network!`, 'success');
      setActiveView('browse');
    } catch (err) {
      showToast('Error registering item. Please try again.', 'error');
    }
  };

  const handleStartClaim = (item) => {
    setSelectedItem(null); // Close detail modal
    setClaimModalItem(item); // Open claim challenge modal
  };

  const handleClaimSuccess = async (itemId, note) => {
    try {
      const updated = await itemsService.updateStatus(itemId, 'matched', note);
      setItems(prev => prev.map(i => i.id === itemId ? updated : i));
      setClaimModalItem(null);
      showToast('Ownership claim submitted! The reporter has been alerted.', 'success');
    } catch (err) {
      showToast('Failed to record claim.', 'error');
    }
  };

  const handleReunite = async (itemId) => {
    try {
      const updated = await itemsService.updateStatus(itemId, 'reunited');
      setItems(prev => prev.map(i => i.id === itemId ? updated : i));
      if (selectedItem?.id === itemId) {
        setSelectedItem(updated);
      }
      showToast('Item officially marked as reunited! Thank you for helping the community.', 'success');
    } catch (err) {
      showToast('Failed to update status.', 'error');
    }
  };

  const handleResetDefaults = () => {
    const defaults = itemsService.resetDefaults();
    setItems(defaults);
    showToast('Reset catalog to factory demonstration data.', 'info');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col font-sans selection:bg-[#0071E3] selection:text-white">
      
      {/* Apple Floating Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-2.5 bg-neutral-900/95 text-white px-4 py-2.5 rounded-full shadow-apple-card apple-blur text-xs font-medium border border-neutral-700">
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
            {toast.type === 'info' && <Radio className="w-4 h-4 text-[#0071E3]" />}
            <span>{toast.message}</span>
            <button onClick={() => setToast(null)} className="ml-2 text-neutral-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Navigation Bar */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenReport={handleOpenReport}
        itemsCount={items.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <Hero
              onOpenReport={handleOpenReport}
              onBrowseItems={() => setActiveView('browse')}
              onOpenRadar={() => setActiveView('radar')}
              onSelectItem={setSelectedItem}
              featuredItems={items}
            />
            <StatsBanner />
            <ItemGrid
              items={items}
              onSelectItem={setSelectedItem}
              onOpenReport={handleOpenReport}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenRadar={() => setActiveView('radar')}
            />
            <AboutSection onOpenReport={handleOpenReport} />
          </>
        )}

        {activeView === 'radar' && (
          <FindMyRadarView
            items={items}
            onSelectItem={setSelectedItem}
            onOpenReport={handleOpenReport}
          />
        )}

        {activeView === 'browse' && (
          <ItemGrid
            items={items}
            onSelectItem={setSelectedItem}
            onOpenReport={handleOpenReport}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onOpenRadar={() => setActiveView('radar')}
          />
        )}

        {activeView === 'my-items' && (
          <MyItemsView
            items={items}
            onSelectItem={setSelectedItem}
            onOpenReport={handleOpenReport}
            onResetDefaults={handleResetDefaults}
          />
        )}

        {activeView === 'about' && (
          <AboutSection onOpenReport={handleOpenReport} />
        )}
      </main>

      {/* Modals */}
      {selectedItem && (
        <ItemDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onStartClaim={handleStartClaim}
          onReunite={handleReunite}
        />
      )}

      {reportModalOpen && (
        <ReportModal
          initialType={reportInitialType}
          onClose={() => setReportModalOpen(false)}
          onSubmitItem={handleCreateItem}
        />
      )}

      {claimModalItem && (
        <ClaimModal
          item={claimModalItem}
          onClose={() => setClaimModalItem(null)}
          onSuccess={handleClaimSuccess}
        />
      )}

      {/* Global Directory Footer */}
      <Footer 
        setActiveView={setActiveView} 
        onOpenReport={handleOpenReport} 
      />

    </div>
  );
}
