export interface FoodItem {
  id: string;
  name: string;
  description?: string;
  unit: string;
  servingSize: number;
  fat: number;
  carbs: number;
  protein: number;
  calories: number;
}

const STORAGE_KEY = "nutrition-calculator-items";

export const loadFoodItems = (): FoodItem[] => {
  if (typeof window === "undefined") return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading food items:", error);
    return [];
  }
};

export const saveFoodItems = (items: FoodItem[]): void => {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Error saving food items:", error);
  }
};

export const addFoodItem = (item: Omit<FoodItem, "id">): FoodItem => {
  const items = loadFoodItems();
  const newItem: FoodItem = {
    ...item,
    id: Date.now().toString(),
  };
  
  items.push(newItem);
  saveFoodItems(items);
  return newItem;
};

export const updateFoodItem = (id: string, updates: Partial<FoodItem>): void => {
  const items = loadFoodItems();
  const index = items.findIndex((item) => item.id === id);
  
  if (index !== -1) {
    items[index] = { ...items[index], ...updates };
    saveFoodItems(items);
  }
};

export const deleteFoodItem = (id: string): void => {
  const items = loadFoodItems();
  const filtered = items.filter((item) => item.id !== id);
  saveFoodItems(filtered);
};

export const validateFoodItem = (item: Partial<FoodItem>): string[] => {
  const errors: string[] = [];

  if (!item.name || item.name.trim().length === 0) {
    errors.push("Food name is required");
  }

  if (!item.unit || item.unit.trim().length === 0) {
    errors.push("Unit is required");
  }

  if (item.servingSize === undefined || item.servingSize <= 0) {
    errors.push("Serving size must be greater than 0");
  }

  if (item.fat === undefined || item.fat < 0) {
    errors.push("Fat content must be 0 or greater");
  }

  if (item.carbs === undefined || item.carbs < 0) {
    errors.push("Carbs content must be 0 or greater");
  }

  if (item.protein === undefined || item.protein < 0) {
    errors.push("Protein content must be 0 or greater");
  }

  if (item.calories === undefined || item.calories < 0) {
    errors.push("Calories must be 0 or greater");
  }

  return errors;
};

