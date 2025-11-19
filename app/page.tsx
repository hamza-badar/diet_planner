"use client";

import { useState, useEffect } from "react";
import { UtensilsCrossed, Plus, LayoutList, Calculator as CalculatorIcon } from "lucide-react";
import AddFoodItem from "@/components/AddFoodItem";
import FoodItemsList from "@/components/FoodItemsList";
import DietPlanner from "@/components/DietPlanner";
import ThemeToggle from "@/components/ThemeToggle";
import { useStore } from "@/lib/store";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"add" | "list" | "plan">("add");
  const loadItems = useStore((state) => state.loadItems);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-indigo-100 dark:bg-indigo-900 w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 sm:w-7 sm:h-7 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white">
                  Nutrition Calculator
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
                  Track your food nutrition and create diet plans
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-2 flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => setActiveTab("add")}
            className={`flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg font-medium transition-colors ${
              activeTab === "add"
                ? "bg-indigo-600 text-white"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm sm:text-base">Add Food Item</span>
          </button>
          <button
            onClick={() => setActiveTab("list")}
            className={`flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg font-medium transition-colors ${
              activeTab === "list"
                ? "bg-indigo-600 text-white"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <LayoutList className="w-4 h-4" />
            <span className="text-sm sm:text-base">My Food Items</span>
          </button>
          <button
            onClick={() => setActiveTab("plan")}
            className={`flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg font-medium transition-colors ${
              activeTab === "plan"
                ? "bg-indigo-600 text-white"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <CalculatorIcon className="w-4 h-4" />
            <span className="text-sm sm:text-base">Diet Calculator</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {activeTab === "add" && <AddFoodItem />}
        {activeTab === "list" && <FoodItemsList />}
        {activeTab === "plan" && <DietPlanner />}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            Made with 💪🏻 by Hamza
          </p>
        </div>
      </footer>
    </div>
  );
}
