const express = require("express");
const app = express();
const PORT = 4001;

app.get("/", (req, res) => {
  res.send("Tracking Service running");
});

app.listen(PORT, () => console.log(`Tracking Service: ${PORT}`));
