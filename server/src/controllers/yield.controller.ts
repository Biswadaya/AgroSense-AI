// src/controllers/yield.controller.ts
import { Request, Response } from "express";
import { runPythonModel } from "../services/pythonService";

export const predictYield = async (req: Request, res: Response) => {
    try {
        // Adjust this list to match your yield model's required features order
        // Example uses same features as classifier; modify if different
        console.log("inside yeild function");

        const { Crop, Crop_Year, Season, State, Area, Production, Annual_Rainfall, Fertilizer, Pesticide } = req.body;

        if (
            [Crop, Crop_Year, Season, State, Area, Production, Annual_Rainfall, Fertilizer, Pesticide].some((v) => v === undefined)
        ) {
            return res.status(400).json({ success: false, error: "Missing required inputs." });
        }

        console.log("right inputs");


        const features = [Crop, Crop_Year, Season, State, Area, Production, Annual_Rainfall, Fertilizer, Pesticide].map(Number);

        const pyRes = await runPythonModel(features, "yield");
        console.log("pyRes:", pyRes);
        if (!pyRes || (pyRes as any).success === false) {
            const errMsg = (pyRes as any)?.error || "Unknown error from Python model";
            console.error("Python returned success=false:", pyRes);
            return res.status(500).json({ success: false, error: errMsg, pyRes });
        }
        return res.json({ success: true, data: pyRes.result });
    } catch (err: any) {
        return res.status(500).json({ success: false, error: err.message || err.toString() });
    }
};
