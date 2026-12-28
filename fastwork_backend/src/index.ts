import express, { type Request, type Response } from "express";
import { pool } from "./db.js";
const app = express();
const port = Number(process.env.PORT) || 3000;

app.get("/", (req: Request, res: Response) => {
  return res.json({ message: "test" });
});

app.get("/test-db", async (req: Request, res: Response) => {
  const data = await pool.query("select * from users");
  return res.status(200).json({ message: data.rows[0].name });
});

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
