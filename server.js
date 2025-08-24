const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

let dataFile = "./data.json";

// Get all jewellery items
app.get("/jewellery", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataFile));
  res.json(data);
});

// Add new jewellery
app.post("/jewellery", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataFile));
  const newItem = { id: Date.now(), ...req.body };
  data.push(newItem);
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
  res.json(newItem);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
