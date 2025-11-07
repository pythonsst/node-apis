const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 Your API is live locally!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
