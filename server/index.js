import express from "express";
import cors from "cors";
import pg from "pg";
const app = express();
const port = 3000;

app.use(cors({
  origin: "http://192.168.1.3:5173",
}));
app.use(express.json());
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world", 
  password: "240322",
  port: 5432,
});

db.connect()
  .then(() => console.log("PostgreSQL connected"))
  .catch((err) => console.log("DB connection error:", err));
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});
app.get("/burgers", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM burgers ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch burgers" });
  }
});
app.post("/burgers", async (req, res) => {
  const { name, price, image_url, category, is_popular } = req.body;

  if (!name || !price || !image_url || !category) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await db.query(
      `INSERT INTO burgers (name, price, image_url, category, is_popular)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`,
      [name, price, image_url, category, is_popular]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to add burger" });
  }
});
app.put("/burgers/:id", async (req, res) => {
  const { id } = req.params;
  const { name, price, image_url, category, is_popular } = req.body;

  if (!name || !price || !image_url || !category) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await db.query(
      `UPDATE burgers
      SET name = $1, price = $2, image_url = $3, category = $4, is_popular = $5
      WHERE id = $6
      RETURNING *`,
      [name, price, image_url, category, is_popular, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Burger not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to update burger" });
  }
});

app.post("/order", async (req, res) => {
  try {
    const order = req.body;

    console.log("Order received:", order);

    // 🔥 for now just return success
    res.status(200).json({ message: "Order received successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to process order" });
  }
});
app.delete("/burgers/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.query(
      "DELETE FROM burgers WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Burger not found" });
    }

    res.json({ message: "Burger deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to delete burger" });
  }
});

app.listen(port,"0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});