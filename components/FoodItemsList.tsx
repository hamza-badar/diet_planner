"use client";

import { useState, useRef } from "react";
import { useStore } from "@/lib/store";
import { Search, Download, Upload, Trash2, Edit2, X, Check } from "lucide-react";
import { exportToExcel, exportToCSV, importFromFile } from "@/lib/import-export";
import { FoodItem } from "@/lib/storage";

export default function FoodItemsList() {
  const { items, deleteItem, updateItem, importItems } = useStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<FoodItem>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportExcel = () => {
    if (items.length === 0) {
      alert("No items to export!");
      return;
    }
    exportToExcel(items);
  };

  const handleExportCSV = () => {
    if (items.length === 0) {
      alert("No items to export!");
      return;
    }
    exportToCSV(items);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importFromFile(file);
      importItems(imported);
      alert(`Successfully imported ${imported.length} items!`);
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to import file");
    }
  };

  const startEdit = (item: FoodItem) => {
    setEditingId(item.id);
    setEditForm(item);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = () => {
    if (editingId && editForm) {
      updateItem(editingId, editForm);
      setEditingId(null);
      setEditForm({});
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteItem(id);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">My Food Items</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Total: {items.length} item{items.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Export/Import Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleImport}
            className="hidden"
          />
          
          <button
            onClick={handleExportExcel}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors text-sm font-medium"
          >
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Export Excel</span>
          </button>
          
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors text-sm font-medium"
          >
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
        <input
          type="text"
          placeholder="Search food items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
        />
      </div>

      {/* Items List */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            {searchTerm
              ? "No items found matching your search."
              : "No food items yet. Add your first item to get started!"}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Food Name
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Description
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Serving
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
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  {editingId === item.id ? (
                    // Edit Mode
                    <>
                      <td className="py-2 px-4">
                          <input
                            type="text"
                            value={editForm.name || ""}
                            onChange={(e) =>
                              setEditForm({ ...editForm, name: e.target.value })
                            }
                            className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-sm"
                          />
                      </td>
                      <td className="py-2 px-4">
                          <input
                            type="text"
                            value={editForm.description || ""}
                            onChange={(e) =>
                              setEditForm({ ...editForm, description: e.target.value })
                            }
                            className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-sm"
                            placeholder="Optional"
                          />
                      </td>
                      <td className="py-2 px-4">
                        <div className="flex gap-1">
                          <input
                            type="number"
                            value={editForm.servingSize || ""}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                servingSize: parseFloat(e.target.value),
                              })
                            }
                            className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-sm"
                          />
                          <input
                            type="text"
                            value={editForm.unit || ""}
                            onChange={(e) =>
                              setEditForm({ ...editForm, unit: e.target.value })
                            }
                            className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-sm"
                          />
                        </div>
                      </td>
                      <td className="py-2 px-4 text-right">
                        <input
                          type="number"
                          value={editForm.fat || ""}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              fat: parseFloat(e.target.value),
                            })
                          }
                          className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-sm text-right"
                        />
                      </td>
                      <td className="py-2 px-4 text-right">
                        <input
                          type="number"
                          value={editForm.carbs || ""}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              carbs: parseFloat(e.target.value),
                            })
                          }
                          className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-sm text-right"
                        />
                      </td>
                      <td className="py-2 px-4 text-right">
                        <input
                          type="number"
                          value={editForm.protein || ""}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              protein: parseFloat(e.target.value),
                            })
                          }
                          className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-sm text-right"
                        />
                      </td>
                      <td className="py-2 px-4 text-right">
                        <input
                          type="number"
                          value={editForm.calories || ""}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              calories: parseFloat(e.target.value),
                            })
                          }
                          className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded text-sm text-right"
                        />
                      </td>
                      <td className="py-2 px-4">
                        <div className="flex gap-1 justify-center">
                          <button
                            onClick={saveEdit}
                            className="p-1 text-green-600 hover:bg-green-50 rounded"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    // View Mode
                    <>
                      <td className="py-3 px-4 font-medium text-gray-800 dark:text-gray-200">
                        {item.name}
                      </td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400 text-sm">
                        {item.description || "-"}
                      </td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                        {item.servingSize} {item.unit}
                      </td>
                      <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-400">
                        {item.fat.toFixed(1)}
                      </td>
                      <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-400">
                        {item.carbs.toFixed(1)}
                      </td>
                      <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-400">
                        {item.protein.toFixed(1)}
                      </td>
                      <td className="py-3 px-4 text-right font-medium text-gray-800 dark:text-gray-200">
                        {Math.round(item.calories)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => startEdit(item)}
                            className="p-1 text-indigo-600 hover:bg-indigo-50 rounded transition"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id, item.name)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Info */}
      {items.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            <strong>Tip:</strong> You can export your data to Excel/CSV and import it later. Data is stored locally in your browser.
          </p>
        </div>
      )}
    </div>
  );
}
