const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Express Server!");
});

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "success",
    message: "Server is running",
  });
});

// Add user
app.post("/users", (req, res) => {
  const { name } = req.body;

  res.status(201).json({
    message: "User created successfully",
    user: { name },
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
