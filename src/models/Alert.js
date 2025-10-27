// models/alertModel.js
// 🔹 Modelo lógico para la tabla "Alertas" en Supabase

export const AlertModel = {
  table: "Alertas",

  // Campos esperados en la tabla
  fields: {
    id: "id",
    mensaje: "mensaje",
    leido: "leido",
    fechaAlerta: "fechaalerta",
    userId: "userid",
  },
};
