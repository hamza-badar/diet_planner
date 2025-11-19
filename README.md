# Nutrition Calculator 🥗

A modern, lightweight web application for tracking food nutrition and creating personalized diet plans. All data is stored locally in your browser - no backend, no database, complete privacy!

## ✨ Features

- **Local Storage**: All data stored in browser localStorage - complete privacy
- **Food Item Management**: Add, edit, and delete food items with detailed nutrition information
- **Excel/CSV Import/Export**: Import your existing food database or export your items
- **Diet Plan Calculator**: Build custom diet plans by selecting food items and quantities
- **Real-time Calculations**: Automatic calculation of total nutrition values
- **PDF Export**: Export your diet plans as professional PDF reports
- **Input Validation**: Comprehensive validation to ensure data accuracy
- **Beautiful UI**: Modern, responsive design with Tailwind CSS
- **No Authentication Required**: Start using immediately, no sign-up needed

## 🚀 Tech Stack

- **Next.js 14** (App Router) - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Modern styling
- **Zustand** - Lightweight state management
- **SheetJS (xlsx)** - Excel/CSV import/export
- **jsPDF** - PDF generation
- **Lucide React** - Beautiful icons

## 📦 Installation

### Prerequisites

- Node.js 18 or higher

### Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open your browser:**
Visit [http://localhost:3000](http://localhost:3000)

That's it! No environment variables, no API keys, no configuration needed.

## 🎯 Usage

### Adding Food Items

1. Go to "Add Food Item" tab
2. Fill in the food details:
   - **Food Name**: Name of the food item
   - **Unit**: Measurement unit (grams, cups, pieces, etc.)
   - **Serving Size**: Standard serving size
   - **Nutrition Values**: Fat, Carbs, Protein, Calories (per serving)
3. Click "Save Food Item"

All fields are validated to ensure data accuracy.

### Managing Your Food Database

1. Go to "My Food Items" tab
2. **Search**: Use the search bar to filter items
3. **Edit**: Click the edit icon to modify any item
4. **Delete**: Click the trash icon to remove items
5. **Export**: 
   - Click "Export Excel" to download as .xlsx
   - Click "Export CSV" to download as .csv
6. **Import**: 
   - Click "Import" to upload Excel/CSV files
   - Supports various column name formats

### Creating Diet Plans

1. Go to "Diet Calculator" tab
2. Optionally, enter a plan name (e.g., "Morning Meal", "Post-Workout")
3. Select a food item from the dropdown
4. Enter number of servings
5. Click "Add to Plan"
6. Adjust servings directly in the table if needed
7. View real-time nutrition totals
8. Click "Export PDF" to save your plan

The calculator shows:
- Individual item nutrition values
- Total nutrition values
- Macronutrient distribution
- Percentage of daily values

## 📊 Data Format

### Food Items Structure

When importing, your Excel/CSV should have these columns:

| Column | Description | Required |
|--------|-------------|----------|
| Food Name | Name of the food | Yes |
| Unit | Measurement unit | Yes |
| Serving Size | Standard serving size | Yes |
| Fat (g) | Fat content per serving | Yes |
| Carbs (g) | Carbohydrate content | Yes |
| Protein (g) | Protein content | Yes |
| Calories | Calorie content | Yes |

The importer is flexible and supports various column names like "Name", "Item", "fat", etc.

## 🔧 Technical Details

### Data Storage

All data is stored in browser's `localStorage` under the key `nutrition-calculator-items`. This means:
- ✅ No server required
- ✅ Complete privacy
- ✅ Works offline
- ⚠️ Data is device-specific
- ⚠️ Clearing browser data will delete items (use export/import for backup)

### Project Structure

```
nutrition_calculator/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── AddFoodItem.tsx       # Add/create food items
│   ├── FoodItemsList.tsx     # List, edit, import/export
│   └── DietPlanner.tsx       # Diet calculator with PDF export
├── lib/
│   ├── storage.ts            # localStorage utilities
│   ├── store.ts              # Zustand state management
│   ├── import-export.ts      # Excel/CSV handling
│   └── pdf-export.ts         # PDF generation
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

### State Management

Uses Zustand for simple, lightweight state management:
- `items`: Array of food items
- `loadItems()`: Load from localStorage
- `addItem()`: Add new item
- `updateItem()`: Edit existing item
- `deleteItem()`: Remove item
- `importItems()`: Bulk import
- `clearAllItems()`: Clear all data

## 📤 Export/Import

### Exporting Data

**Excel (.xlsx):**
- Preserves formatting
- Single sheet named "BaseData"
- Auto-sized columns
- Best for archiving

**CSV (.csv):**
- Plain text format
- Universal compatibility
- Smaller file size
- Easy to edit in any spreadsheet software

### Importing Data

Supports both Excel (.xlsx, .xls) and CSV formats. The importer:
- Automatically detects column names
- Handles multiple naming conventions
- Validates imported data
- Prevents duplicate IDs
- Shows import success/failure messages

## 🖨️ PDF Export

The PDF export feature creates professional diet plan reports with:
- Plan name and generation date
- Detailed item breakdown table
- Total nutritional summary
- Percentage of daily values
- Macronutrient distribution
- Professional formatting

PDFs are perfect for:
- Sharing with trainers or nutritionists
- Meal planning
- Tracking progress
- Creating meal prep guides

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git push
```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Click "Deploy"

That's it! No environment variables needed.

### Deploy to Other Platforms

The app works on any static hosting:
- Netlify
- GitHub Pages
- Cloudflare Pages
- AWS S3 + CloudFront

Build command:
```bash
npm run build
```

Output directory: `.next`

## 🔒 Privacy & Data

- **100% Local**: All data stays in your browser
- **No Tracking**: No analytics, no cookies, no tracking
- **No Account**: Use immediately without signing up
- **No Server**: Data never leaves your device
- **Exportable**: Your data, your control

### Data Backup

Since data is stored locally:
1. **Regular Exports**: Export your data periodically
2. **Multiple Devices**: Use import/export to sync between devices
3. **Browser Data**: Don't clear browser data unless backed up

## ⚙️ Customization

### Changing Colors

Edit `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      // Your custom colors
    },
  },
},
```

### Adding Units

Edit the unit dropdown in `components/AddFoodItem.tsx`:

```tsx
<option value="your-unit">Your Unit</option>
```

### Modifying Daily Values

Edit percentages in `lib/pdf-export.ts` and `components/DietPlanner.tsx`:

```typescript
// Current values based on 2000 calorie diet
fat: 78g
carbs: 275g
protein: 50g
calories: 2000
```

## 🐛 Troubleshooting

### Data Not Saving

- Check if localStorage is enabled in your browser
- Ensure you're not in private/incognito mode
- Check browser storage limits (usually 5-10MB)

### Import Not Working

- Ensure file is .xlsx, .xls, or .csv format
- Check that columns match expected names
- Verify data has no empty rows at the top

### PDF Export Issues

- Make sure you have items in your diet plan
- Try a different browser if export fails
- Check browser console for specific errors

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 💬 Support

If you encounter issues:
1. Check this README
2. Look at browser console for errors
3. Open an issue on GitHub

## 🎉 Acknowledgments

Built with modern web technologies:
- [Next.js](https://nextjs.org/)
- [SheetJS](https://sheetjs.com/)
- [jsPDF](https://github.com/parallax/jsPDF)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

---

**Made with ❤️ for nutrition tracking**

No servers, no databases, no complexity - just pure nutrition tracking.
