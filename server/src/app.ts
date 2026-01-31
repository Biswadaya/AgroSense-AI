// src/app.ts (update)
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import predictRoute from "./routes/predictCrop.route"
import yieldRoute from "./routes/yeild.route";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.json({ message: "✅ TypeScript Server is running!" }));

// existing classifier route
app.use("/api/predict", predictRoute);

// new yield prediction route
app.use("/api/yield", yieldRoute);

export default app;
