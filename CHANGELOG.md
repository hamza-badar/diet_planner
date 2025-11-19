# Changelog

All notable changes to the Nutrition Calculator project.

## [2.0.0] - 2024 (Complete Refactor)

### 🎉 Major Changes

**Removed:**
- ❌ Google Sheets integration
- ❌ Google OAuth authentication
- ❌ NextAuth.js dependency
- ❌ Google APIs dependency
- ❌ Backend API routes
- ❌ Server dependencies

**Added:**
- ✅ LocalStorage for data persistence
- ✅ Excel (.xlsx) import/export
- ✅ CSV import/export
- ✅ PDF export for diet plans
- ✅ Inline editing for food items
- ✅ Input validation
- ✅ Sample data file
- ✅ Comprehensive documentation

### 🔧 Technical Changes

**Dependencies Added:**
- `xlsx` (^0.18.5) - Excel/CSV handling
- `jspdf` (^2.5.1) - PDF generation
- `jspdf-autotable` (^3.8.2) - PDF tables

**Dependencies Removed:**
- `next-auth`
- `googleapis`

### 📝 Features

**Food Item Management:**
- Add food items with validation
- Edit items inline in table
- Delete with confirmation
- Search/filter items
- Import from Excel/CSV
- Export to Excel/CSV

**Diet Calculator:**
- Create diet plans
- Add/remove items
- Adjust servings inline
- Real-time nutrition calculations
- Macronutrient distribution
- Export plans as PDF
- Daily value percentages

**User Interface:**
- Modern Tailwind CSS design
- Responsive layout
- Tab-based navigation
- Success/error messages
- Loading states
- Icons from Lucide React

**Data Management:**
- LocalStorage persistence
- Import/Export for backup
- Validation on all inputs
- Error handling
- Sample data included

### 📚 Documentation

**New Files:**
- `README.md` - Complete guide
- `QUICKSTART.md` - Quick setup
- `DEPLOYMENT.md` - Deploy guide
- `FEATURES.md` - Feature list
- `CHANGELOG.md` - This file
- `sample-data.csv` - Sample items

### 🔒 Privacy

- All data stored locally
- No external API calls
- No tracking or analytics
- No authentication required
- Complete data ownership

### 🚀 Deployment

- Zero configuration needed
- No environment variables
- Deploy to Vercel in one click
- Works on any static host
- 100% free to run

---

## [1.0.0] - Initial Release

### Features

- Google Sheets integration
- Google OAuth authentication
- Add food items
- View food items
- Create diet plans
- Calculate nutrition totals
- Responsive design

### Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- NextAuth.js
- Google APIs
- Zustand

---

## Migration Guide (1.0 → 2.0)

### For Users

**Exporting Data from v1.0:**
1. Open your Google Sheet
2. Download as Excel or CSV
3. Keep this file safe

**Importing to v2.0:**
1. Open the new app
2. Go to "My Food Items"
3. Click "Import"
4. Select your downloaded file

### For Developers

**Breaking Changes:**
- Removed all Google authentication
- Removed all API routes
- Changed data storage to localStorage
- New import/export system

**New Libraries:**
```bash
npm install xlsx jspdf jspdf-autotable
```

**Removed Libraries:**
```bash
npm uninstall next-auth googleapis
```

**File Changes:**
- Deleted: `lib/googleSheets.ts`
- Deleted: `app/api/**` (all API routes)
- Deleted: `types/next-auth.d.ts`
- Added: `lib/storage.ts`
- Added: `lib/import-export.ts`
- Added: `lib/pdf-export.ts`

---

## Future Plans

### Planned Features

- 🔄 Data sync across devices (optional)
- 📱 Progressive Web App (PWA)
- 📊 Charts and visualizations
- 🍽️ Meal templates
- 📅 Weekly planning
- 🎨 Theme customization
- 🌍 Multi-language support
- 🔔 Nutrition goals & tracking
- 📈 Historical data & trends
- 🖼️ Food images

### Under Consideration

- Recipe calculator
- Barcode scanning
- Nutritional database integration
- Social sharing features
- Print layouts
- Dark mode

---

**Note**: Version 2.0 is a complete rewrite focused on privacy, simplicity, and zero dependencies on external services.

