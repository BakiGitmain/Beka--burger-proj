import express from "express";
import cors from "cors";
import pg from "pg";
import http from "http";
import { Server } from "socket.io";

const app = express();
const port = 3000;

// 🔥 MIDDLEWARE
app.use(cors());
app.use(express.json());

// 🔥 DATABASE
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

// 🔥 CREATE SERVER FIRST
const server = http.createServer(app);

// 🔥 SOCKET SETUP (MOVE THIS UP ⬆️)
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("Admin connected");
});

// ================= ROUTES =================

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// GET BURGERS
app.get("/burgers", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM burgers ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch burgers" });
  }
});

// ADD BURGER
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

// UPDATE BURGER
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

// GET ORDERS
app.get("/orders", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM orders ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.log(err);
  }
});

// UPDATE ORDER STATUS
app.put("/orders/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    await db.query(
      "UPDATE orders SET status = $1 WHERE id = $2",
      [status, id]
    );

    res.json({ message: "Updated" });
  } catch (err) {
    console.log(err);
  }
});

// CREATE ORDER
app.post("/order", async (req, res) => {
  try {
    const {
      orderType,
      customerInfo,
      items,
      subtotal,
      deliveryFee,
      packingFee,
      total,
    } = req.body;

    // 🔥 INSERT + RETURN ORDER (THIS IS THE FIX)
    const result = await db.query(
      `INSERT INTO orders 
      (full_name, phone, second_phone, address, location, order_type, items, subtotal, delivery_fee, packing_fee, total)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING *`,
      [
        customerInfo.fullName,
        customerInfo.phone,
        customerInfo.secondPhone || null,
        customerInfo.address,
        customerInfo.location,
        orderType,
        JSON.stringify(items),
        subtotal,
        deliveryFee,
        packingFee,
        total,
      ]
    );

    const newOrder = result.rows[0]; // 🔥 IMPORTANT

    // 🔥 SEND FULL ORDER TO FRONTEND
    io.emit("new-order", newOrder);

    res.status(200).json({ message: "Order saved" });

  } catch (err) {
    console.log("DB ERROR:", err);
    res.status(500).json({ error: "Failed to save order" });
  }
});

// DELETE BURGER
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

// 🔥 START SERVER
server.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});