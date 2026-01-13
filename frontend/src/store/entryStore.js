import { create } from 'zustand';
import { entryService } from '../services/entryService.js';

export const useEntryStore = create((set) => ({
  entries: [],
  currentEntry: null,
  isLoading: false,
  error: null,

  fetchEntries: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await entryService.getAllEntries();
      set({
        entries: data.entries || [],
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to fetch entries';
      set({
        isLoading: false,
        error: errorMessage,
      });
    }
  },

  fetchEntry: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const data = await entryService.getEntry(id);
      set({
        currentEntry: data.entry,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to fetch entry';
      set({
        isLoading: false,
        error: errorMessage,
      });
    }
  },

  createEntry: async (title, content) => {
    set({ isLoading: true, error: null });
    try {
      const data = await entryService.createEntry(title, content);
      set((state) => ({
        entries: [data.entry, ...state.entries],
        isLoading: false,
        error: null,
      }));
      return { success: true, entry: data.entry };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to create entry';
      set({
        isLoading: false,
        error: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  },

  updateEntry: async (id, title, content) => {
    set({ isLoading: true, error: null });
    try {
      const data = await entryService.updateEntry(id, title, content);
      set((state) => ({
        entries: state.entries.map((entry) =>
          entry.id === id ? data.entry : entry
        ),
        currentEntry: data.entry,
        isLoading: false,
        error: null,
      }));
      return { success: true, entry: data.entry };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to update entry';
      set({
        isLoading: false,
        error: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  },

  deleteEntry: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await entryService.deleteEntry(id);
      set((state) => ({
        entries: state.entries.filter((entry) => entry.id !== id),
        currentEntry: state.currentEntry?.id === id ? null : state.currentEntry,
        isLoading: false,
        error: null,
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to delete entry';
      set({
        isLoading: false,
        error: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  },

  setCurrentEntry: (entry) => set({ currentEntry: entry }),
  clearCurrentEntry: () => set({ currentEntry: null }),
  clearError: () => set({ error: null }),
}));
