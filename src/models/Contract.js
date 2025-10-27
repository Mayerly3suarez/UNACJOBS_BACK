// models/contractModel.js
// 🔹 Modelo lógico para la tabla "Contratos" en Supabase

export const ContractModel = {
  table: "Contratos",

  // Campos esperados en la tabla
  fields: {
    id: "id",
    tipo: "tipo",
    fechaInicio: "fechainicio",
    fechaFin: "fechafin",
    activo: "activo",
    userId: "userid",
  },
};
