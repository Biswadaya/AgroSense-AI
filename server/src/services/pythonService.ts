// src/services/pythonService.ts
import { spawn } from "child_process";
import path from "path";

type PythonResponse = {
  success?: boolean;
  modelType?: string;
  result?: any;
  error?: string;
  raw?: string;
};

const PYTHON_EXEC = process.env.PYTHON_PATH || "python3" || "python";
const PYTHON_SCRIPT = path.join(__dirname, "../../python/predictor.py");
const DEFAULT_TIMEOUT_MS = 30_000; // 30s, increase if SHAP/explainer is heavy

export const runPythonModel = (features: number[], modelType: "classification" | "yield" = "classification", timeoutMs = DEFAULT_TIMEOUT_MS): Promise<PythonResponse> => {
  return new Promise((resolve, reject) => {
    const payload = { modelType, features };

    const python = spawn(PYTHON_EXEC, [PYTHON_SCRIPT], {
      env: { ...process.env },
      stdio: ["pipe", "pipe", "pipe"],
      shell: true   // 👈 add this line
    });


    let stdout = "";
    let stderr = "";
    let timedOut = false;

    // timeout guard
    const timer = setTimeout(() => {
      timedOut = true;
      python.kill("SIGKILL");
    }, timeoutMs);

    python.stdin.write(JSON.stringify(payload));
    python.stdin.end();

    python.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });

    python.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    python.on("error", (err) => {
      clearTimeout(timer);
      reject(new Error(`Failed to start Python process: ${err.message}`));
    });

    python.on("close", (code) => {
      clearTimeout(timer);
      if (timedOut) {
        return reject(new Error(`Python process timed out after ${timeoutMs}ms. Stderr: ${stderr}`));
      }

      if (code !== 0) {
        // Return stderr & stdout for debugging
        return reject(new Error(`Python exited with code ${code}. stderr: ${stderr} stdout: ${stdout}`));
      }

      // Try safe JSON parse
      try {
        const parsed = JSON.parse(stdout);
        return resolve(parsed);
      } catch (parseErr: any) {
        return reject(new Error(`Unable to parse Python JSON output: ${parseErr.message}. Raw stdout: ${stdout}. Stderr: ${stderr}`));
      }
    });
  });
};
