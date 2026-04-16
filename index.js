const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Warmtepomp app werkt LIVE!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});
