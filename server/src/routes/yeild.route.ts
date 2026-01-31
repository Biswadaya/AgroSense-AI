// src/routes/yield.route.ts
import { Router } from "express";
import { predictYield } from "../controllers/yield.controller";

const router = Router();

router.post("/", predictYield);

export default router;
