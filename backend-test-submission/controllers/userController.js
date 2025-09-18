import { Log } from "/logging-middleware/log.js";

export async function getUser(req, res) {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      await Log("backend", "error", "handler", "Invalid user id received");
      return res.status(400).json({ error: "Invalid ID" });
    }

    const user = { id, name: "Test User" };
    await Log("backend", "info", "db", `User with id ${id} fetched`);
    res.json(user);
  } catch (err) {
    await Log("backend", "fatal", "db", "Critical database failure");
    res.status(500).json({ error: "Server error" });
  }
}