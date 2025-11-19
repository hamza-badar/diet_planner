import * as XLSX from "xlsx";
import { FoodItem } from "./storage";

export const exportToExcel = (items: FoodItem[]): void => {
  // Prepare data in the format similar to BaseData sheet
  const data = items.map((item) => ({
    "Food Name": item.name,
    "Description": item.description || "",
    "Unit": item.unit,
    "Serving Size": item.servingSize,
    "Fat (g)": item.fat,
    "Carbs (g)": item.carbs,
    "Protein (g)": item.protein,
    "Calories": item.calories,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "BaseData");

  // Auto-size columns
  const maxWidth = data.reduce((w, r) => Math.max(w, r["Food Name"].length), 10);
  worksheet["!cols"] = [
    { wch: maxWidth },
    { wch: 25 },
    { wch: 15 },
    { wch: 15 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
  ];

  XLSX.writeFile(workbook, `nutrition-data-${new Date().toISOString().split("T")[0]}.xlsx`);
};

export const exportToCSV = (items: FoodItem[]): void => {
  const data = items.map((item) => ({
    "Food Name": item.name,
    "Description": item.description || "",
    "Unit": item.unit,
    "Serving Size": item.servingSize,
    "Fat (g)": item.fat,
    "Carbs (g)": item.carbs,
    "Protein (g)": item.protein,
    "Calories": item.calories,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const csv = XLSX.utils.sheet_to_csv(worksheet);

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", `nutrition-data-${new Date().toISOString().split("T")[0]}.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const importFromFile = (file: File): Promise<Omit<FoodItem, "id">[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: "binary" });
        
        // Try to find BaseData sheet, or use first sheet
        const sheetName = workbook.SheetNames.includes("BaseData") 
          ? "BaseData" 
          : workbook.SheetNames[0];
        
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet) as any[];

        const items: Omit<FoodItem, "id">[] = jsonData.map((row) => {
          // Handle different possible column names
          const getName = () => 
            row["Food Name"] || row["name"] || row["Name"] || row["Item"] || "";
          
          const getDescription = () => 
            row["Description"] || row["description"] || row["desc"] || "";
          
          const getUnit = () => 
            row["Unit"] || row["unit"] || row["Measurement"] || "";
          
          const getServingSize = () => 
            parseFloat(row["Serving Size"] || row["servingSize"] || row["Serving"] || "1");
          
          const getFat = () => 
            parseFloat(row["Fat (g)"] || row["Fat"] || row["fat"] || "0");
          
          const getCarbs = () => 
            parseFloat(row["Carbs (g)"] || row["Carbs"] || row["carbs"] || "0");
          
          const getProtein = () => 
            parseFloat(row["Protein (g)"] || row["Protein"] || row["protein"] || "0");
          
          const getCalories = () => 
            parseFloat(row["Calories"] || row["calories"] || row["Cal"] || "0");

          const description = getDescription();
          return {
            name: getName(),
            description: description || undefined,
            unit: getUnit(),
            servingSize: getServingSize(),
            fat: getFat(),
            carbs: getCarbs(),
            protein: getProtein(),
            calories: getCalories(),
          };
        });

        resolve(items);
      } catch (error) {
        reject(new Error("Failed to parse file. Please ensure it's a valid Excel or CSV file."));
      }
    };

    reader.onerror = () => {
      reject(new Error("Failed to read file"));
    };

    reader.readAsBinaryString(file);
  });
};

