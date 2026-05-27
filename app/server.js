const express = require("express");
const { Client } = require("pg");

const app = express();

const client = new Client({
  host: process.env.DB_HOST || "postgres-service",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "postgres",
  port: 5432,
});

client.connect()
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });

app.get("/", async (req, res) => {
  try {
    const result = await client.query("SELECT NOW()");
    
    res.json({
      status: "running",
      database: "connected",
      time: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      database: "failed",
      error: err.message,
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
