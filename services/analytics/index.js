const express = require("express");
const app = express();
const PORT = 5001;

app.get("/", (req, res) => {
  res.send("Analytics Service running");
});

app.listen(PORT, () => console.log(`Analytics Service: ${PORT}`));
