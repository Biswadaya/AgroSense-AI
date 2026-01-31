export interface SavedPrediction {
  id: string;
  type: 'crop' | 'yield';
  timestamp: number;
  result: string;
  topFactors: string;
  inputs: Record<string, any>;
}

const STORAGE_KEY = 'agrohelper-predictions';
const MAX_PREDICTIONS = 5;

export const savePrediction = (prediction: Omit<SavedPrediction, 'id' | 'timestamp'>) => {
  const existing = getRecentPredictions();
  const newPrediction: SavedPrediction = {
    ...prediction,
    id: Date.now().toString(),
    timestamp: Date.now(),
  };
  
  const updated = [newPrediction, ...existing].slice(0, MAX_PREDICTIONS);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const getRecentPredictions = (): SavedPrediction[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const clearPredictions = () => {
  localStorage.removeItem(STORAGE_KEY);
};
