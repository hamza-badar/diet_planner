# Getting Started 🚀

Welcome to your new Nutrition Calculator app! This guide will help you get up and running.

## ⚡ Quick Setup

### 1. Install Dependencies

```bash
npm install
```

This installs all required packages:
- Next.js 14 (React framework)
- TypeScript (type safety)
- Tailwind CSS (styling)
- xlsx (Excel/CSV support)
- jspdf (PDF generation)
- Zustand (state management)
- Lucide React (icons)

### 2. Run the Development Server

```bash
npm run dev
```

### 3. Open Your Browser

Visit [http://localhost:3000](http://localhost:3000)

That's it! No configuration needed. 🎉

## 📊 Load Sample Data (Optional)

Want to get started quickly? Import the sample data:

1. Go to "My Food Items" tab
2. Click "Import"
3. Select `sample-data.csv` from the project root
4. You now have 15 common food items!

**Sample items include:**
- Chicken Breast
- Brown Rice
- Eggs
- Banana
- Broccoli
- Salmon
- Oatmeal
- And more...

## 🎯 Your First Diet Plan

Let's create your first diet plan:

### Step 1: Add or Import Food Items

**Option A - Add Manually:**
1. Click "Add Food Item" tab
2. Fill in: Chicken Breast, 100g serving, nutrients
3. Click "Save"

**Option B - Import Sample Data:**
1. Click "My Food Items" tab
2. Click "Import" button
3. Select `sample-data.csv`

### Step 2: Create a Diet Plan

1. Click "Diet Calculator" tab
2. Enter plan name: "My Breakfast"
3. Select "Eggs" from dropdown
4. Enter servings: "2"
5. Click "Add to Plan"
6. Repeat for other items

### Step 3: Review Totals

See your total nutrition:
- Total Fat (with % daily value)
- Total Carbs (with % daily value)
- Total Protein (with % daily value)
- Total Calories (with % daily value)
- Macronutrient distribution

### Step 4: Export as PDF

1. Click "Export PDF" button
2. PDF downloads automatically
3. Share with your trainer/nutritionist!

## 💡 Tips for Success

### Data Management

1. **Export Regularly**
   - Go to "My Food Items" → "Export Excel"
   - Keep backups of your food database

2. **Import Your Own Data**
   - Create Excel/CSV with columns: Food Name, Unit, Serving Size, Fat (g), Carbs (g), Protein (g), Calories
   - Import using "My Food Items" → "Import"

3. **Edit Existing Items**
   - Click the edit icon (✏️) in "My Food Items"
   - Make changes inline
   - Changes save automatically

### Diet Planning

1. **Adjust Servings**
   - Change servings directly in the calculator table
   - Totals update automatically

2. **Name Your Plans**
   - Use descriptive names: "Breakfast", "Post-Workout", etc.
   - Makes PDFs easier to organize

3. **Check Daily Values**
   - Percentages based on 2000 calorie diet
   - Adjust to your personal needs

## 🗂️ File Structure

```
nutrition_calculator/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Main page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── AddFoodItem.tsx     # Add food form
│   ├── FoodItemsList.tsx   # Items list with import/export
│   └── DietPlanner.tsx     # Calculator with PDF export
├── lib/                     # Utilities
│   ├── storage.ts          # localStorage functions
│   ├── store.ts            # State management
│   ├── import-export.ts    # Excel/CSV handling
│   └── pdf-export.ts       # PDF generation
├── sample-data.csv          # Sample food items
├── README.md               # Full documentation
├── QUICKSTART.md           # Quick start guide
├── DEPLOYMENT.md           # Deploy instructions
├── FEATURES.md             # Feature breakdown
└── package.json            # Dependencies
```

## 🔧 Common Tasks

### Add a New Food Item

1. Tab: "Add Food Item"
2. Fill form (all fields required)
3. Click "Save Food Item"

### Search Food Items

1. Tab: "My Food Items"
2. Type in search box
3. List filters automatically

### Edit a Food Item

1. Tab: "My Food Items"
2. Click edit icon (✏️)
3. Make changes inline
4. Click checkmark (✓) to save

### Delete a Food Item

1. Tab: "My Food Items"
2. Click trash icon (🗑️)
3. Confirm deletion

### Export Your Data

**Excel:**
- Tab: "My Food Items"
- Click "Export Excel"
- File downloads as .xlsx

**CSV:**
- Tab: "My Food Items"
- Click "Export CSV"
- File downloads as .csv

### Import Data

1. Tab: "My Food Items"
2. Click "Import"
3. Select .xlsx or .csv file
4. Items added to your database

### Create Diet Plan

1. Tab: "Diet Calculator"
2. (Optional) Enter plan name
3. Select food item
4. Enter servings
5. Click "Add to Plan"
6. Repeat for more items

### Export Diet Plan

1. Create diet plan (see above)
2. Click "Export PDF"
3. PDF downloads with all details

## 📱 Using on Mobile

The app works great on mobile:

- Responsive design adapts to screen size
- Touch-friendly buttons
- Swipe-friendly tables
- Mobile browsers supported

**Tip**: Add to home screen for app-like experience!

### iOS (Safari):
1. Tap Share button
2. Tap "Add to Home Screen"
3. App appears on home screen

### Android (Chrome):
1. Tap menu (⋮)
2. Tap "Add to Home screen"
3. App appears in app drawer

## 🔒 Privacy & Data

### Where is My Data?

All data is stored in your browser's localStorage:
- Device-specific storage
- Not sent to any server
- Complete privacy
- Offline capable

### Backing Up Data

**Important:** localStorage can be cleared if you:
- Clear browser data
- Uninstall browser
- Switch devices

**Solution:** Export regularly!
1. Go to "My Food Items"
2. Click "Export Excel" or "Export CSV"
3. Keep file safe

### Moving to Another Device

1. **On old device:** Export your data
2. **On new device:** Open app and import

## 🚀 Building for Production

### Development Build

```bash
npm run dev
```
- Fast refresh
- Debug mode
- Not optimized

### Production Build

```bash
npm run build
npm start
```
- Optimized code
- Minified files
- Production-ready

### Deploy to Vercel

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete instructions.

Quick version:
```bash
# Push to GitHub
git push

# Import to Vercel
# vercel.com → Import Project

# Done!
```

## 📚 Learn More

- **Full Documentation**: [README.md](README.md)
- **Features List**: [FEATURES.md](FEATURES.md)
- **Deployment Guide**: [DEPLOYMENT.md](DEPLOYMENT.md)
- **Quick Start**: [QUICKSTART.md](QUICKSTART.md)
- **Changes**: [CHANGELOG.md](CHANGELOG.md)

## ❓ FAQ

### Q: Do I need an account?
**A:** No! Start using immediately.

### Q: Is my data private?
**A:** Yes! Everything stays in your browser.

### Q: Can I use this offline?
**A:** Yes! After first load, works offline.

### Q: How do I backup my data?
**A:** Export to Excel/CSV regularly.

### Q: Can I import from Excel?
**A:** Yes! Both .xlsx and .csv supported.

### Q: Is it free?
**A:** Yes! 100% free forever.

### Q: Can I modify the code?
**A:** Yes! It's open source.

### Q: Does it work on mobile?
**A:** Yes! Fully responsive.

## 🆘 Need Help?

1. **Check the docs**: Most answers are in [README.md](README.md)
2. **Sample data**: Import `sample-data.csv` to see how it works
3. **Browser console**: Press F12 to see any errors
4. **GitHub issues**: Report bugs or request features

## 🎉 You're Ready!

Start tracking your nutrition:

1. ✅ Install dependencies (`npm install`)
2. ✅ Run dev server (`npm run dev`)
3. ✅ Open browser (http://localhost:3000)
4. ✅ Import sample data (optional)
5. ✅ Add your own food items
6. ✅ Create diet plans
7. ✅ Export PDFs
8. ✅ Track your nutrition!

Happy tracking! 🥗💪

---

**Pro Tip**: Star this repo if you find it useful! ⭐

