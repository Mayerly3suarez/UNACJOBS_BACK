const { supabase } = require("../config/db.js");

exports.getDocumentsByUser = async (req, res, next) => {
  try {
    const userId = req.query.userId || req.user.id;

    const { data, error } = await supabase
      .from("Documentos")
      .select("*")
      .eq("candidato", userId);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.createDocument = async (req, res, next) => {
  try {
    const { nombre_documento, tipo, url } = req.body;

    const { data, error } = await supabase
      .from("Documentos")
      .insert([{ candidato: req.user.id, nombre_documento, tipo, url }])
      .select();

    if (error) throw error;

    res.status(201).json({ message: "Documento creado", data });
  } catch (err) {
    next(err);
  }
};

exports.deleteDocument = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from("Documentos")
      .delete()
      .eq("id", id);

    if (error) throw error;

    res.json({ message: "Documento eliminado" });
  } catch (err) {
    next(err);
  }
};
