require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");
const userRoutes = require("./routes/userRoutes");
const documentRoutes = require("./routes/documentRoutes");
const contractRoutes = require("./routes/contractRoutes");
const alertRoutes = require("./routes/alertRoutes");
const errorHandler = require("./middlewares/errorHandler");
const { generarAlertasVencimiento } = require("./services/alertService");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// rutas
app.use("/api/users", userRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/contracts", contractRoutes);
app.use("/api/alerts", alertRoutes);

// error handler
app.use(errorHandler);

// sincronizar db y arrancar
const PORT = process.env.PORT || 4000;
sequelize.sync({ alter: true }).then(async () => {
  console.log("✅ DB sincronizada");
  app.listen(PORT, () => console.log(`🚀 Server en puerto ${PORT}`));
  // Opcional: generar alertas iniciales cuando arranque
  try {
    const alerts = await generarAlertasVencimiento(15);
    console.log("Alertas generadas: ", alerts.length);
  } catch (e) {
    console.error("Error generando alertas:", e.message);
  }
}).catch(err => {
  console.error("Error sincronizando DB:", err);
});
