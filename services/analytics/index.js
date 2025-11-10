const express = require("express");
const app = express();
const PORT = 5001;

// Middleware to log every incoming request
app.use((req, res, next) => {
  console.log(`[Analytics Service] ${req.method} ${req.url} was called`);
  next();
});

app.get("/", (req, res) => {
  res.send("Analytics Service running");
});

app.listen(PORT, () => console.log(`Analytics Service running on port ${PORT}`));
