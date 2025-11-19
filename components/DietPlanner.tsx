"use client";

import { useStore } from "@/lib/store";
import { useDietStore } from "@/lib/diet-store";
import { Plus, Trash2, FileDown, Calculator } from "lucide-react";
import { exportDietPlanToPDF } from "@/lib/pdf-export";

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

const MEAL_TYPES: { value: MealType; label: string }[] = [
  { value: "breakfast", label: "Breakfast" },
  { value: "mid_day_snack", label: "Mid-Day Snack" },
  { value: "lunch", label: "Lunch" },
  { value: "evening_snack", label: "Evening Snack" },
  { value: "dinner", label: "Dinner" },
];

export default function DietPlanner() {
  const items = useStore((state) => state.items);
  
  // Use diet store for persistent state
  const {
    dietItems,
    personName,
    selectedFoodId,
    quantity,
    selectedMealType,
    setPersonName,
    setSelectedFoodId,
    setQuantity,
    setSelectedMealType,
    addDietItem,
    removeDietItem,
    updateDietItemQuantity,
  } = useDietStore();

  const handleAddToDiet = () => {
    if (!selectedFoodId || !quantity || parseFloat(quantity) <= 0) {
      alert("Please select a food item and enter a valid quantity.");
      return;
    }

    const foodItem = items.find((item) => item.id === selectedFoodId);
    if (!foodItem) return;

    const newDietItem: DietItem = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      foodItemId: foodItem.id,
      name: foodItem.name,
      unit: foodItem.unit,
      servingSize: foodItem.servingSize,
      quantity: parseFloat(quantity),
      fat: foodItem.fat,
      carbs: foodItem.carbs,
      protein: foodItem.protein,
      calories: foodItem.calories,
      mealType: selectedMealType,
    };

    addDietItem(newDietItem);
  };

  const handleRemoveItem = (id: string) => {
    removeDietItem(id);
  };

  const handleQuantityChange = (id: string, newQuantity: string) => {
    const qty = parseFloat(newQuantity);
    if (isNaN(qty) || qty < 0) return;

    updateDietItemQuantity(id, qty);
  };

  const calculateTotals = () => {
    return dietItems.reduce(
      (totals, item) => {
        const multiplier = item.quantity;
        return {
          fat: totals.fat + item.fat * multiplier,
          carbs: totals.carbs + item.carbs * multiplier,
          protein: totals.protein + item.protein * multiplier,
          calories: totals.calories + item.calories * multiplier,
        };
      },
      { fat: 0, carbs: 0, protein: 0, calories: 0 }
    );
  };

  const handleExportPDF = () => {
    if (dietItems.length === 0) {
      alert("Please add items to your diet plan first!");
      return;
    }

    const totals = calculateTotals();
    const fileName = personName.trim()
      ? `${personName.trim().replace(/\s+/g, "_")}'s_diet_plan.pdf`
      : "diet_plan.pdf";
    
    exportDietPlanToPDF(dietItems, totals, personName.trim() || undefined, fileName);
  };

  const totals = calculateTotals();

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <div className="text-center py-12">
          <Calculator className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            No food items available. Add some food items first to create a diet
            plan!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Add Item Form */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
              Diet Calculator
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Build your diet plan and calculate total nutrition
            </p>
          </div>
          {dietItems.length > 0 && (
            <button
              onClick={handleExportPDF}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm font-medium"
            >
              <FileDown className="w-4 h-4" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>
          )}
        </div>

        {/* Person Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Plan for (Optional)
          </label>
          <input
            type="text"
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            placeholder="e.g., John Doe, Sarah"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
          />
        </div>

        {/* Add Item Form */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Meal Type
            </label>
            <select
              value={selectedMealType}
              onChange={(e) => setSelectedMealType(e.target.value as MealType)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            >
              {MEAL_TYPES.map((meal) => (
                <option key={meal.value} value={meal.value}>
                  {meal.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Food Item
            </label>
            <select
              value={selectedFoodId}
              onChange={(e) => setSelectedFoodId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            >
              <option value="">Choose an item...</option>
              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.servingSize} {item.unit})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Number of Servings
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="0"
              step="0.1"
              min="0"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            />
          </div>

          <div className="flex items-end sm:col-span-2 lg:col-span-1">
            <button
              onClick={handleAddToDiet}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add to Plan
            </button>
          </div>
        </div>
      </div>

      {/* Diet Items Table */}
      {dietItems.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-8">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-6">
            Your Diet Plan Items
          </h3>

          {/* Render meals by type */}
          {MEAL_TYPES.map((mealType) => {
            const mealItems = dietItems.filter((item) => item.mealType === mealType.value);
            if (mealItems.length === 0) return null;

            const mealTotals = mealItems.reduce(
              (totals, item) => ({
                fat: totals.fat + item.fat * item.quantity,
                carbs: totals.carbs + item.carbs * item.quantity,
                protein: totals.protein + item.protein * item.quantity,
                calories: totals.calories + item.calories * item.quantity,
              }),
              { fat: 0, carbs: 0, protein: 0, calories: 0 }
            );

            return (
              <div key={mealType.value} className="mb-8">
                <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  {mealType.label}
                </h4>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Food Item
                        </th>
                        <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Servings
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Total Quantity
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Fat (g)
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Carbs (g)
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Protein (g)
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Calories
                        </th>
                        <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {mealItems.map((item) => {
                        const totalQuantity = item.quantity * item.servingSize;
                        const itemTotals = {
                          fat: item.fat * item.quantity,
                          carbs: item.carbs * item.quantity,
                          protein: item.protein * item.quantity,
                          calories: item.calories * item.quantity,
                        };

                        return (
                          <tr
                            key={item.id}
                            className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                          >
                            <td className="py-3 px-4 font-medium text-gray-800 dark:text-gray-200">
                              {item.name}
                            </td>
                            <td className="py-3 px-4 text-center">
                              <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) =>
                                  handleQuantityChange(item.id, e.target.value)
                                }
                                step="0.1"
                                min="0"
                                className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                              />
                            </td>
                            <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                              {totalQuantity.toFixed(1)} {item.unit}
                            </td>
                            <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-400">
                              {itemTotals.fat.toFixed(1)}
                            </td>
                            <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-400">
                              {itemTotals.carbs.toFixed(1)}
                            </td>
                            <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-400">
                              {itemTotals.protein.toFixed(1)}
                            </td>
                            <td className="py-3 px-4 text-right font-medium text-gray-800 dark:text-gray-200">
                              {Math.round(itemTotals.calories)}
                            </td>
                            <td className="py-3 px-4 text-center">
                              <button
                                onClick={() => handleRemoveItem(item.id)}
                                className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition"
                                title="Remove"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                      {/* Meal Subtotal */}
                      <tr className="bg-indigo-50 dark:bg-indigo-900/20 font-semibold">
                        <td colSpan={3} className="py-2 px-4 text-gray-800 dark:text-gray-200">
                          {mealType.label} Total
                        </td>
                        <td className="py-2 px-4 text-right text-gray-800 dark:text-gray-200">
                          {mealTotals.fat.toFixed(1)}
                        </td>
                        <td className="py-2 px-4 text-right text-gray-800 dark:text-gray-200">
                          {mealTotals.carbs.toFixed(1)}
                        </td>
                        <td className="py-2 px-4 text-right text-gray-800 dark:text-gray-200">
                          {mealTotals.protein.toFixed(1)}
                        </td>
                        <td className="py-2 px-4 text-right text-gray-800 dark:text-gray-200">
                          {Math.round(mealTotals.calories)}
                        </td>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}

          {/* Totals Section */}
          <div className="border-t-2 border-gray-200 dark:border-gray-700 pt-6">
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
              Total Nutritional Values
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 rounded-xl p-4 sm:p-6 border border-orange-200 dark:border-orange-800">
                <p className="text-xs sm:text-sm font-medium text-orange-700 dark:text-orange-400 mb-1">
                  Total Fat
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-orange-800 dark:text-orange-300">
                  {totals.fat.toFixed(1)}
                  <span className="text-base sm:text-lg ml-1">g</span>
                </p>
                <p className="text-xs text-orange-600 dark:text-orange-500 mt-1">
                  {totals.calories > 0 ? ((totals.fat * 9 / totals.calories) * 100).toFixed(0) : 0}% of Total*
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl p-4 sm:p-6 border border-blue-200 dark:border-blue-800">
                <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400 mb-1">
                  Total Carbs
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-blue-800 dark:text-blue-300">
                  {totals.carbs.toFixed(1)}
                  <span className="text-base sm:text-lg ml-1">g</span>
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-500 mt-1">
                  {totals.calories > 0 ? ((totals.carbs * 4 / totals.calories) * 100).toFixed(0) : 0}% of Total*
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 rounded-xl p-4 sm:p-6 border border-green-200 dark:border-green-800">
                <p className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-400 mb-1">
                  Total Protein
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-green-800 dark:text-green-300">
                  {totals.protein.toFixed(1)}
                  <span className="text-base sm:text-lg ml-1">g</span>
                </p>
                <p className="text-xs text-green-600 dark:text-green-500 mt-1">
                  {totals.calories > 0 ? ((totals.protein * 4 / totals.calories) * 100).toFixed(0) : 0}% of Total*
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl p-4 sm:p-6 border border-purple-200 dark:border-purple-800">
                <p className="text-xs sm:text-sm font-medium text-purple-700 dark:text-purple-400 mb-1">
                  Total Calories
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-purple-800 dark:text-purple-300">
                  {Math.round(totals.calories)}
                  <span className="text-base sm:text-lg ml-1">kcal</span>
                </p>
                <p className="text-xs text-purple-600 dark:text-purple-500 mt-1">
                  100% of Total*
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
              * % of Total Calories ({Math.round(totals.calories)} kcal)
            </p>
          </div>

          {/* Macros Breakdown */}
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Macronutrient Distribution
            </h5>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {totals.fat > 0
                    ? (
                        (totals.fat * 9) /
                        (totals.fat * 9 +
                          totals.carbs * 4 +
                          totals.protein * 4) *
                        100
                      ).toFixed(0)
                    : 0}
                  %
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">Fat</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {totals.carbs > 0
                    ? (
                        (totals.carbs * 4) /
                        (totals.fat * 9 +
                          totals.carbs * 4 +
                          totals.protein * 4) *
                        100
                      ).toFixed(0)
                    : 0}
                  %
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">Carbs</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {totals.protein > 0
                    ? (
                        (totals.protein * 4) /
                        (totals.fat * 9 +
                          totals.carbs * 4 +
                          totals.protein * 4) *
                        100
                      ).toFixed(0)
                    : 0}
                  %
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">Protein</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
