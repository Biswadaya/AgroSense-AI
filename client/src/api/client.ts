import axios from 'axios';
import type {
  CropPredictRequest,
  CropPredictResponse,
  YieldPredictRequest,
  YieldPredictResponse
} from '@/types/api';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// api client is `api` (axios instance)
export const predictCrop = async (data: CropPredictRequest): Promise<any> => {
  const transformedData = {
    features: [
      data.N,
      data.P,
      data.K,
      data.temperature,
      data.humidity,
      data.ph,
      data.rainfall,
    ],
  };

  // axios returns the full response; return .data (the payload) so callers get the result object
  const axiosRes = await api.post("http://127.0.0.1:8001/predict", transformedData);
  return axiosRes.data; // <<== return payload (e.g. { success: true, prediction: 'rice', feature_importance: { ... } })
};


export const predictYield = async (data: YieldPredictRequest): Promise<YieldPredictResponse> => {

  const transformedData = {
    features: [
      data.Crop,
      data.Crop_Year,
      data.Season,
      data.State,
      data.Area,
      data.Production,
      data.Annual_Rainfall,
      data.Fertilizer,
      data.Pesticide,
    ],
  };

  const axiosRes = await api.post<YieldPredictResponse>('http://127.0.0.1:8001/yield', transformedData);
  console.log(axiosRes.data);
  return axiosRes.data;
};

export default api;
