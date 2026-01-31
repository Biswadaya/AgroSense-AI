# AgroHelper - Smart Crop & Yield Predictions (Indian Farmer-Friendly Version)

A farmer-friendly ML demo application for agricultural predictions with English + Hindi localization, built with React, TypeScript, Material-UI, and Recharts.

## ✨ Key Features

- **🌾 Bilingual Support**: Full English + Hindi translations with easy language toggle
- **🎨 Indian Design System**: Saffron (#FF9933), Green (#138808), Indigo (#2B4EA1) color palette
- **📱 Mobile-First**: Large fonts (16-18px base), big touch targets, responsive design
- **💡 Farmer-Friendly**: Contextual tooltips, helper text, practical farming advice
- **📊 Visual Analytics**: Feature importance charts showing prediction factors
- **💾 Recent Predictions**: LocalStorage tracking of last 5 predictions
- **🔍 Example Data**: Quick "Try Example" buttons for testing
- **📖 Helpful Tips**: Collapsible panel with farming tips and measurement guidance

## 🚀 Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment** (create `.env` file):
   ```
   VITE_API_URL=http://localhost:5000
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. Access at `http://localhost:8080`

## 🎨 Design System

- **Primary**: Saffron #FF9933 (CTAs)
- **Secondary**: Deep Green #138808 (success, charts)
- **Accent**: Indigo #2B4EA1 (headers, links)
- **Background**: Off-white #F7FAF6
- **Fonts**: Noto Sans, Hind (optimized for Indian languages)

## 📂 Project Structure

```
src/
├── api/          - API client configuration
├── components/   - Reusable components (Header, Charts, Language Toggle)
├── contexts/     - Language context for i18n
├── data/         - Crop/Season/State mappings & example data
├── locales/      - Translation files (en.json, hi.json)
├── pages/        - Home, PredictCrop, PredictYield
├── theme/        - MUI theme with Indian design system
├── types/        - TypeScript interfaces
└── utils/        - LocalStorage utilities
```

## 🌐 API Requirements

Backend must provide:
- `POST /api/predict` - Crop recommendation
- `POST /api/yield` - Yield prediction

See original README_AGROHELPER.md for API contract details.

## 🙏 Credits

Built with React, TypeScript, Material-UI, and Recharts for Indian farmers.
