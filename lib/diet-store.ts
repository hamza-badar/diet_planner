import { create } from "zustand";

type MealType = "breakfast" | "lunch" | "evening_snack" | "dinner" | "mid_day_snack";

interface DietItem {
  id: string;
  foodItemId: string;
  name: string;
  unit: string;
  servingSize: number;
  quantity: number;
  fat: number;
  carbs: number;
  protein: number;
  calories: number;
  mealType: MealType;
}

interface DietStoreState {
  dietItems: DietItem[];
  personName: string;
  selectedFoodId: string;
  quantity: string;
  selectedMealType: MealType;
  setDietItems: (items: DietItem[]) => void;
  setPersonName: (name: string) => void;
  setSelectedFoodId: (id: string) => void;
  setQuantity: (qty: string) => void;
  setSelectedMealType: (type: MealType) => void;
  addDietItem: (item: DietItem) => void;
  removeDietItem: (id: string) => void;
  updateDietItemQuantity: (id: string, quantity: number) => void;
  clearDietPlan: () => void;
}

export const useDietStore = create<DietStoreState>((set) => ({
  dietItems: [],
  personName: "",
  selectedFoodId: "",
  quantity: "",
  selectedMealType: "breakfast",
  
  setDietItems: (items) => set({ dietItems: items }),
  setPersonName: (name) => set({ personName: name }),
  setSelectedFoodId: (id) => set({ selectedFoodId: id }),
  setQuantity: (qty) => set({ quantity: qty }),
  setSelectedMealType: (type) => set({ selectedMealType: type }),
  
  addDietItem: (item) => set((state) => ({
    dietItems: [...state.dietItems, item],
    selectedFoodId: "",
    quantity: "",
  })),
  
  removeDietItem: (id) => set((state) => ({
    dietItems: state.dietItems.filter((item) => item.id !== id),
  })),
  
  updateDietItemQuantity: (id, quantity) => set((state) => ({
    dietItems: state.dietItems.map((item) =>
      item.id === id ? { ...item, quantity } : item
    ),
  })),
  
  clearDietPlan: () => set({
    dietItems: [],
    personName: "",
    selectedFoodId: "",
    quantity: "",
    selectedMealType: "breakfast",
  }),
}));

