import { Request, Response } from "express";
import { runPythonModel } from "../services/pythonService";
import { log } from "console";

export const predictCrop = async (req: Request, res: Response) => {
  try {
    console.log("inside predict function");
    
    const { N, P, K, temperature, humidity, ph, rainfall } = req.body;

    if (
      [N, P, K, temperature, humidity, ph, rainfall].some(
        (val) => val === undefined
      )
    ) {
      return res.status(400).json({ error: "Missing required input values." });
    }

    const features = [N, P, K, temperature, humidity, ph, rainfall];

    const result = await runPythonModel(features);

    return res.status(200).json({
      success: true,
      message: "Prediction successful",
      data: result,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: "Prediction failed",
      error: err.toString(),
    });
  }
};
