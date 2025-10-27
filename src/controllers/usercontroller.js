const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { supabase } = require("../config/supabaseClient");
require("dotenv").config();

// Registro de usuario
exports.register = async (req, res, next) => {
  try {
    const { nombre, apellido, email, password, rol } = req.body;

    if (!nombre || !email || !password)
      return res.status(400).json({ error: "Faltan datos obligatorios" });

    // Verificar si el usuario ya existe
    const { data: existing, error: existErr } = await supabase
      .from("Usuarios")
      .select("*")
      .eq("email", email)
      .maybeSingle();

    if (existErr) throw existErr;
    if (existing) return res.status(400).json({ error: "El email ya está registrado" });

    // Encriptar contraseña
    const hashed = await bcrypt.hash(password, 10);

    // Crear usuario
    const { data, error } = await supabase
      .from("Usuarios")
      .insert([
        {
          nombre,
          apellido,
          email,
          password: hashed,
          rol: rol || "docente",
        },
      ])
      .select("id, nombre, apellido, email, rol")
      .single();

    if (error) throw error;

    res.status(201).json({
      message: "Usuario creado correctamente",
      user: data,
    });
  } catch (err) {
    next(err);
  }
};

// Inicio de sesión
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ error: "Faltan datos" });

    // Buscar usuario
    const { data: user, error } = await supabase
      .from("Usuarios")
      .select("*")
      .eq("email", email)
      .single();

    if (error || !user)
      return res.status(404).json({ error: "Usuario no encontrado" });

    // Validar contraseña
    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return res.status(401).json({ error: "Credenciales inválidas" });

    // Generar token
    const token = jwt.sign(
      { id: user.id, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Enviar respuesta
    res.json({
      message: "Inicio de sesión exitoso",
      token,
      user: {
        id: user.id,
        nombre: user.nombre,
        apellido: user.apellido,
        email: user.email,
        rol: user.rol,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Obtener datos del usuario autenticado
exports.me = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("Usuarios")
      .select("id, nombre, apellido, email, rol")
      .eq("id", req.user.id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
};
