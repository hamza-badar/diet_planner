import { create } from "zustand";
import { FoodItem, loadFoodItems, saveFoodItems } from "./storage";

interface StoreState {
  items: FoodItem[];
  loadItems: () => void;
  addItem: (item: Omit<FoodItem, "id">) => void;
  updateItem: (id: string, updates: Partial<FoodItem>) => void;
  deleteItem: (id: string) => void;
  importItems: (items: Omit<FoodItem, "id">[]) => void;
  clearAllItems: () => void;
}

export const useStore = create<StoreState>((set) => ({
  items: [],
  
  loadItems: () => {
    const items = loadFoodItems();
    set({ items });
  },
  
  addItem: (item) => {
    const newItem: FoodItem = {
      ...item,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    
    set((state) => {
      const newItems = [...state.items, newItem];
      saveFoodItems(newItems);
      return { items: newItems };
    });
  },
  
  updateItem: (id, updates) => {
    set((state) => {
      const newItems = state.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      );
      saveFoodItems(newItems);
      return { items: newItems };
    });
  },
  
  deleteItem: (id) => {
    set((state) => {
      const newItems = state.items.filter((item) => item.id !== id);
      saveFoodItems(newItems);
      return { items: newItems };
    });
  },
  
  importItems: (items) => {
    set((state) => {
      const newItems = items.map((item) => ({
        ...item,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      }));
      
      const allItems = [...state.items, ...newItems];
      saveFoodItems(allItems);
      return { items: allItems };
    });
  },
  
  clearAllItems: () => {
    set({ items: [] });
    saveFoodItems([]);
  },
}));

