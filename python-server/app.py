from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np
import os
import traceback

import warnings
from sklearn.exceptions import InconsistentVersionWarning
warnings.filterwarnings("ignore", category=InconsistentVersionWarning)
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware


# Models folder path
ROOT = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(ROOT, "model")

# Load models at startup
def load(path):
    return joblib.load(path)

# Load classifier
try:
    clf_model = load(os.path.join(MODEL_DIR, "crop_recommendation.pkl"))
    clf_cols  = load(os.path.join(MODEL_DIR, "feature_columns.pkl"))
except Exception as e:
    clf_model = None
    clf_cols = []
    print("Classifier load error:", e)
    traceback.print_exc()

try:
    yield_model = load(os.path.join(MODEL_DIR, "crop_yield_model.pkl"))
    yield_cols  = load(os.path.join(MODEL_DIR, "label_encoders.pkl"))
except Exception as e:
    yield_model = None
    yield_cols = []
    print("Yield model load error:", e)
    traceback.print_exc()

app = FastAPI(title="Crop ML Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictRequest(BaseModel):
    features: list[float]   

class YieldRequest(BaseModel):
    features: list[float]    

@app.get("/health")
def health():
    print(MODEL_DIR)
    return {"ok": True, "clf_loaded": clf_model is not None, "yield_loaded": yield_model is not None}

@app.post("/predict")
def predict(req: PredictRequest):
    if clf_model is None:
        raise HTTPException(status_code=500, detail="Classifier not loaded")
    try:
        arr = np.array(req.features).reshape(1, -1)
        pred = clf_model.predict(arr)[0]
        importances = {}
        if hasattr(clf_model, "feature_importances_"):
            importances = dict(zip(clf_cols, clf_model.feature_importances_.tolist()))
        print(pred)
        print(importances)
        return {"success": True, "prediction": str(pred), "feature_importance": importances}
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/yield")
def predict_yield(req: YieldRequest):
    if yield_model is None:
        raise HTTPException(status_code=500, detail="Yield model not loaded")
    try:
        arr = np.array(req.features).reshape(1, -1)
        pred = float(yield_model.predict(arr)[0])
        importances = {}
        if hasattr(yield_model, "feature_importances_"):
            importances = dict(zip(yield_cols, yield_model.feature_importances_.tolist()))
        return {"success": True, "predicted_yield": pred, "feature_importance": importances}
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

# uvicorn app:app --host 127.0.0.1 --port 8001 --reload