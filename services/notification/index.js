const express = require("express");
const app = express();
const PORT = 1884;

app.get("/", (req, res) => {
  res.send("Notification Service running");
});

app.listen(PORT, () => console.log(`Notification Service: ${PORT}`));
