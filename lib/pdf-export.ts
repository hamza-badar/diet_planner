import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface DietItem {
  name: string;
  unit: string;
  quantity: number;
  servingSize: number;
  fat: number;
  carbs: number;
  protein: number;
  calories: number;
  mealType: string;
}

interface DietPlanTotals {
  fat: number;
  carbs: number;
  protein: number;
  calories: number;
}

export const exportDietPlanToPDF = (
  dietItems: DietItem[],
  totals: DietPlanTotals,
  personName?: string,
  fileName?: string
): void => {
  const doc = new jsPDF();
  
  // Title
  doc.setFontSize(20);
  doc.setTextColor(67, 56, 202); // Indigo color
  doc.text("Diet Plan", 14, 20);
  
  // Person name and date
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  if (personName) {
    doc.text(`Plan for: ${personName}`, 14, 28);
  }
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, personName ? 33 : 28);
  
  // Helper to format meal type
  const formatMealType = (mealType: string) => {
    return mealType
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // Group items by meal type
  const mealTypes = ["breakfast", "mid_day_snack", "lunch", "evening_snack", "dinner"];
  const groupedItems = mealTypes.reduce((acc, mealType) => {
    const items = dietItems.filter(item => item.mealType === mealType);
    if (items.length > 0) {
      acc[mealType] = items;
    }
    return acc;
  }, {} as Record<string, typeof dietItems>);

  let currentY = personName ? 38 : 33;

  // Add tables for each meal
  Object.entries(groupedItems).forEach(([mealType, items], index) => {
    // Add meal heading
    if (index > 0) {
      currentY += 10; // Add spacing between meals
    }
    
    doc.setFontSize(14);
    doc.setTextColor(67, 56, 202);
    doc.setFont(undefined, "bold");
    doc.text(formatMealType(mealType), 14, currentY);
    currentY += 5;

    // Prepare table data for this meal
    const tableData = items.map((item, idx) => {
      const actualQuantity = item.quantity * item.servingSize;
      return [
        idx + 1,
        item.name,
        `${actualQuantity.toFixed(1)} ${item.unit}`,
        (item.fat * item.quantity).toFixed(1),
        (item.carbs * item.quantity).toFixed(1),
        (item.protein * item.quantity).toFixed(1),
        Math.round(item.calories * item.quantity),
      ];
    });

    // Add meal table
    autoTable(doc, {
      startY: currentY,
      head: [["#", "Food Item", "Quantity", "Fat (g)", "Carbs (g)", "Protein (g)", "Calories"]],
      body: tableData,
      theme: "striped",
      headStyles: {
        fillColor: [67, 56, 202],
        textColor: 255,
        fontStyle: "bold",
        fontSize: 10,
      },
      alternateRowStyles: {
        fillColor: [245, 247, 250],
      },
      columnStyles: {
        0: { cellWidth: 10, halign: "center" },
        1: { cellWidth: 55 },
        2: { cellWidth: 30, halign: "center" },
        3: { cellWidth: 22, halign: "right" },
        4: { cellWidth: 22, halign: "right" },
        5: { cellWidth: 22, halign: "right" },
        6: { cellWidth: 22, halign: "right" },
      },
      margin: { left: 14 },
    });

    currentY = (doc as any).lastAutoTable.finalY;
  });

  // Get the final Y position after the tables
  const finalY = currentY + 10;

  // Add totals section
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.setFont(undefined, "bold");
  doc.text("Nutritional Summary", 14, finalY);

  // Calculate daily values based on total calories
  const calorieBase = totals.calories;
  const fatDV = ((totals.fat * 9 / calorieBase) * 100).toFixed(0);
  const carbsDV = ((totals.carbs * 4 / calorieBase) * 100).toFixed(0);
  const proteinDV = ((totals.protein * 4 / calorieBase) * 100).toFixed(0);

  // Totals table
  autoTable(doc, {
    startY: finalY + 5,
    head: [["Nutrient", "Total", "% of Total Calories"]],
    body: [
      ["Total Fat", `${totals.fat.toFixed(1)} g`, `${fatDV}%`],
      ["Total Carbohydrates", `${totals.carbs.toFixed(1)} g`, `${carbsDV}%`],
      ["Protein", `${totals.protein.toFixed(1)} g`, `${proteinDV}%`],
      ["Total Calories", `${Math.round(totals.calories)} kcal`, "100%"],
    ],
    theme: "plain",
    headStyles: {
      fillColor: [243, 244, 246],
      textColor: 0,
      fontStyle: "bold",
      halign: "left",
    },
    bodyStyles: {
      fontSize: 10,
    },
    columnStyles: {
      0: { cellWidth: 80, fontStyle: "bold", halign: "left" },
      1: { cellWidth: 50, halign: "right" },
      2: { cellWidth: 52, halign: "right" },
    },
    margin: { left: 14 },
  });

  // Footer note
  const footerY = (doc as any).lastAutoTable.finalY + 10;
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.setFont(undefined, "normal");
  doc.text(`Percentages are based on total calories (${Math.round(totals.calories)} kcal) in this diet plan.`, 14, footerY);
  doc.text("Macronutrient distribution: Fat (9 cal/g), Carbs (4 cal/g), Protein (4 cal/g)", 14, footerY + 4);

  // Add footer with page number
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.width / 2,
      doc.internal.pageSize.height - 10,
      { align: "center" }
    );
  }

  // Save the PDF with provided filename or default
  doc.save(fileName || `diet-plan-${new Date().toISOString().split("T")[0]}.pdf`);
};

