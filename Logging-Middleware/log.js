import axios from "axios";

const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";

export async function Log(stack, level, pkg, message) {
  try {
    const validStacks = ["backend", "frontend"];
    const validLevels = ["debug", "info", "warn", "error", "fatal"];

    if (!validStacks.includes(stack)) throw new Error("Invalid stack");
    if (!validLevels.includes(level)) throw new Error("Invalid level");

    const payload = { stack, level, package: pkg, message };
    const response = await axios.post(LOG_API_URL, payload, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("Log created:", response.data);
    return response.data;
  } catch (error) {
    console.error("Logging failed:", error.message);
  }
}