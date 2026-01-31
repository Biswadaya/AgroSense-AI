# AgroHelper - Smart Crop & Yield Predictions

A clean, minimal, professional ML demo application for agricultural predictions built with React, TypeScript, Material-UI, and Recharts.

## Features

- **Crop Recommendation**: Get smart crop suggestions based on soil nutrients (N, P, K) and environmental factors (temperature, humidity, pH, rainfall)
- **Yield Prediction**: Estimate expected crop yields using historical data and environmental parameters
- **Interactive Visualizations**: Feature importance charts using Recharts to understand prediction factors
- **Responsive Design**: Clean, minimal interface that works on all devices
- **Form Validation**: Client-side validation with helpful error messages
- **Loading States**: Visual feedback during API requests

## Tech Stack

- **React 18** with TypeScript
- **Material-UI (MUI)** for UI components
- **Recharts** for data visualization
- **React Router** for navigation
- **Axios** for API requests
- **Vite** for fast development and building

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A backend server running the ML prediction API (see API Requirements below)

## Installation

1. **Clone the repository** (if not already cloned):
   ```bash
   git clone <your-git-url>
   cd <project-directory>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in the project root:
   ```bash
   VITE_API_URL=http://localhost:5000
   ```
   
   Replace `http://localhost:5000` with your backend server URL.

4. **Start the development server**:
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:8080`

## Project Structure

```
src/
├── api/
│   └── client.ts          # Axios API client configuration
├── components/
│   ├── Header.tsx         # Application header with branding
│   └── FeatureImportanceChart.tsx  # Recharts bar chart component
├── pages/
│   ├── Home.tsx           # Landing page with action cards
│   ├── PredictCrop.tsx    # Crop recommendation form and results
│   ├── PredictYield.tsx   # Yield prediction form and results
│   └── NotFound.tsx       # 404 page
├── theme/
│   └── muiTheme.ts        # Material-UI theme configuration
├── types/
│   └── api.ts             # TypeScript interfaces for API
└── App.tsx                # Main app with routing
```

## API Requirements

The frontend expects a backend server with the following endpoints:

### Crop Prediction Endpoint
- **URL**: `POST /api/predict`
- **Request Body**:
  ```json
  {
    "N": 90,
    "P": 42,
    "K": 43,
    "temperature": 20.87974371,
    "humidity": 82.00274423,
    "ph": 6.502985292,
    "rainfall": 202.9355362
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Prediction successful",
    "data": {
      "prediction": "rice",
      "feature_importance": {
        "rainfall": 0.25,
        "temperature": 0.18,
        "humidity": 0.14,
        "N": 0.11,
        "P": 0.10,
        "K": 0.09,
        "ph": 0.07
      }
    }
  }
  ```

### Yield Prediction Endpoint
- **URL**: `POST /api/yield`
- **Request Body**:
  ```json
  {
    "Crop": 2,
    "Crop_Year": 2020,
    "Season": 1,
    "State": 5,
    "Area": 1200,
    "Production": 4500,
    "Annual_Rainfall": 980,
    "Fertilizer": 250,
    "Pesticide": 60
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "predicted_yield": 3.45,
      "feature_importance": {
        "rainfall": 0.27,
        "temperature": 0.18,
        "humidity": 0.14,
        "N": 0.12,
        "P": 0.10,
        "K": 0.09,
        "ph": 0.05
      }
    }
  }
  ```

## Build for Production

```bash
npm run build
```

The optimized production build will be created in the `dist/` directory.

## Key Features Explained

### Crop Recommendation
- Input soil nutrients (N, P, K) and environmental conditions
- Get ML-powered crop suggestions
- View feature importance to understand which factors most influenced the recommendation
- See top contributing factors highlighted

### Yield Prediction
- Enter crop details and cultivation parameters
- Get estimated yield predictions in tonnes per hectare
- Analyze feature importance through interactive bar charts
- Understand which factors contribute most to yield

### User Experience
- Clean, minimal design with soft greys and calm blues
- Responsive layout that adapts to all screen sizes
- Form validation with helpful error messages
- Loading spinners during API requests
- Smooth transitions and hover effects
- Reset button to clear forms
- Error handling with friendly messages

## Design Philosophy

- **Minimal & Professional**: Clean interface with generous white space
- **Data-Driven**: Clear visualization of ML insights
- **Accessible**: Proper labels, ARIA attributes, and semantic HTML
- **Responsive**: Mobile-first approach with adaptive layouts
- **User-Friendly**: Inline validation and helpful feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### API Connection Issues
- Ensure your backend server is running
- Check that VITE_API_URL in `.env` matches your backend URL
- Verify CORS is properly configured on your backend

### Build Errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf .vite`

## License

This project is for demonstration purposes.
