// server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;
const DATA_FILE = "data.json";

// Middleware setup
app.use(cors());
app.use(bodyParser.json());

// Ensure data file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// 📩 POST route to store contact form submissions
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  // Read existing data
  const existingData = JSON.parse(fs.readFileSync(DATA_FILE));

  // Add new entry
  const newEntry = {
    id: existingData.length + 1,
    name,
    email,
    password,
    message,
    date,
    timestamp: new Date().toLocaleString(),
  };

  existingData.push(newEntry);

  // Save back to file
  fs.writeFileSync(DATA_FILE, JSON.stringify(existingData, null, 2));

  console.log("✅ New Submission Saved:", newEntry);

  res.json({ msg: "Your submission is successful!" });
});

// 📤 GET route to fetch all stored submissions
app.get("/submissions", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data);
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
