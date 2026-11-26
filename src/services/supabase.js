import { createClient } from '@supabase/supabase-js';
import { MOCK_ITEMS } from '../data/mockItems';

// Read env variables if configured by user
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if credentials are valid URL and key
const isConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('placeholder')
);

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const STORAGE_KEY = 'apple_lost_found_items_v1';

// Unified Repository Service that works with Supabase or LocalStorage Fallback seamlessly
export const itemsService = {
  // Get all items
  async getItems() {
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('items')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data && data.length > 0) {
          return data;
        }
      } catch (err) {
        console.warn('Supabase query error, falling back to local storage:', err);
      }
    }

    // LocalStorage Fallback (with seed data on first run)
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing stored items:', e);
      }
    }

    // Initialize with Apple-grade seed data
    localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_ITEMS));
    return MOCK_ITEMS;
  },

  // Create a new item
  async createItem(itemData) {
    const newItem = {
      id: `item-${Date.now()}`,
      createdAt: new Date().toISOString(),
      date: itemData.date || new Date().toISOString(),
      status: 'active',
      timeline: [
        {
          step: itemData.type === 'lost' ? 'Reported Lost' : 'Item Cataloged',
          time: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
          desc: itemData.type === 'lost'
            ? 'Broadcasted across the Find network.'
            : 'Logged safely by finder.'
        }
      ],
      distance: 'Scanning nearby...',
      coordinates: {
        x: Math.floor(Math.random() * 60) + 20,
        y: Math.floor(Math.random() * 60) + 20
      },
      ...itemData
    };

    if (supabase) {
      try {
        const { data, error } = await supabase.from('items').insert([newItem]).select();
        if (!error && data && data[0]) {
          return data[0];
        }
      } catch (err) {
        console.warn('Supabase insert error, saving locally:', err);
      }
    }

    // Update local storage
    const current = await this.getItems();
    const updated = [newItem, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newItem;
  },

  // Claim or resolve an item
  async updateStatus(itemId, newStatus, claimNote = '') {
    const current = await this.getItems();
    const updated = current.map(item => {
      if (item.id === itemId) {
        const updatedItem = {
          ...item,
          status: newStatus,
          timeline: [
            ...item.timeline,
            {
              step: newStatus === 'reunited' ? 'Reunited with Owner' : 'Claim Verification In Progress',
              time: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
              desc: claimNote || (newStatus === 'reunited' ? 'Verified ownership and securely returned.' : 'Owner submitted matching verification response.')
            }
          ]
        };
        return updatedItem;
      }
      return item;
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated.find(i => i.id === itemId);
  },

  // Reset to seed data
  resetDefaults() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_ITEMS));
    return MOCK_ITEMS;
  }
};
