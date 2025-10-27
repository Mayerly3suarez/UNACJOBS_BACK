// models/documentModel.js
// 🔹 Modelo lógico para la tabla "Documentos" en Supabase

export const DocumentModel = {
  table: "Documentos",

  // Campos de la tabla en Supabase
  fields: {
    id: "id",
    candidato: "candidato",
    nombre_documento: "nombre_documento",
    tipo: "tipo",
    url: "url",
    fecha_subida: "fecha_subida",
  },
};
