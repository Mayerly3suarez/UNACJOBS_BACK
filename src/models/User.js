// models/userModel.js
// 🔹 Modelo lógico para la tabla "users" en Supabase

export const UserModel = {
  table: "users", // Nombre de la tabla

  fields: {
    id: "id",
    nombre: "nombre",
    apellido: "apellido",
    email: "email",
    password: "password",
    rol: "rol",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};
