const express = require("express");
const cors = require("cors");
const documentRoutes = require("./src/routes/documentRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/documents", documentRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Servidor UNACJOBS_BACK funcionando sin DB");
});

module.exports = app;
