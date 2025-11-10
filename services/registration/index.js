const express = require("express");
const app = express();
const PORT = 3001;

app.get("/", (req, res) => {
  res.send("Registration Service running");
});

app.listen(PORT, () => console.log(`Registration Service: ${PORT}`));
