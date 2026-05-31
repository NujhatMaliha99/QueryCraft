const express = require("express");
const cors = require("cors");
const path = require("path");

const queryRoutes = require("./routes/queryRoutes");
const schemaRoutes = require("./routes/schemaRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/query", queryRoutes);
app.use("/api/schema", schemaRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "QueryCraft API is running"
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`QueryCraft running on http://localhost:${PORT}`);
});
