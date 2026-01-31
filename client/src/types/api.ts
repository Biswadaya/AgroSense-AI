export interface CropPredictRequest {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
}

export interface YieldPredictRequest {
  Crop: number;
  Crop_Year: number;
  Season: number;
  State: number;
  Area: number;
  Production: number;
  Annual_Rainfall: number;
  Fertilizer: number;
  Pesticide: number;
}

export interface FeatureImportance {
  [key: string]: number;
}

export interface CropPredictResponse {
  success: boolean;
  message: string;
  data: {
    prediction: string;
    feature_importance: FeatureImportance;
  };
}

export interface YieldPredictResponse {
  success: boolean;
  predicted_yield: number;
  feature_importance: FeatureImportance;
}


export interface ErrorResponse {
  success: false;
  error?: string;
  message?: string;
}
