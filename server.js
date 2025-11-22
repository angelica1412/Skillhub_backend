// server.js
const express = require("express");
const dotenv = require("dotenv");
const db = require("./src/models"); // Loads and syncs models
const appRoutes = require("./src/routes");

dotenv.config();

const app = express();
const cors = require("cors");
const PORT = process.env.PORT || 3000;

app.use(cors());

// Middleware to process JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple root route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Skill Hub Backend API." });
});

// Load all Routes
appRoutes(app);

// Run the Server
db.sequelize
  .authenticate()
  .then(() => {
    console.log("Database connection successful.");
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err);
  });
