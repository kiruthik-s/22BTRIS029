import express from "express";
import { Log } from "/logging-middleware/log.js"; 
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());

// Example health check route
app.get("/health", async (req, res) => {
  await Log("backend", "info", "route", "Health check endpoint called");
  res.json({ status: "OK" });
});

app.use("/users", userRoutes);

app.listen(3001, () => {
  console.log("Backend running on port 3001");
});