import { Router } from "express";
import { predictCrop } from "../controllers/predict.controller";

const router = Router();

router.post("/", predictCrop);

export default router;
