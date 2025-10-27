const { supabase } = require("../config/db.js");

exports.createContract = async (req, res, next) => {
  try {
    const { tipo, fechaInicio, fechaFin, userId } = req.body;

    if (!tipo || !fechaInicio || !fechaFin) {
      return res.status(400).json({ error: "Faltan datos" });
    }

    const usuarioId = userId || req.user.id;

    // Inserta un nuevo contrato
    const { data: contract, error } = await supabase
      .from("Contratos")
      .insert([
        { tipo, fechainicio: fechaInicio, fechafin: fechaFin, userid: usuarioId },
      ])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ message: "Contrato creado", contract });
  } catch (err) {
    next(err);
  }
};

exports.getContracts = async (req, res, next) => {
  try {
    const { userId } = req.query;

    let query = supabase.from("Contratos").select("*");

    if (userId) {
      query = query.eq("userid", userId);
    }

    const { data: contracts, error } = await query;

    if (error) throw error;

    res.json(contracts);
  } catch (err) {
    next(err);
  }
};

exports.updateContract = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verifica que exista
    const { data: existing, error: fetchError } = await supabase
      .from("Contratos")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") throw fetchError;
    if (!existing) return res.status(404).json({ error: "Contrato no encontrado" });

    // Actualiza
    const { data: updated, error } = await supabase
      .from("Contratos")
      .update(req.body)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    res.json({ message: "Contrato actualizado", contract: updated });
  } catch (err) {
    next(err);
  }
};

exports.deleteContract = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verifica que exista
    const { data: existing, error: fetchError } = await supabase
      .from("Contratos")
      .select("id")
      .eq("id", id)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") throw fetchError;
    if (!existing) return res.status(404).json({ error: "Contrato no encontrado" });

    // Elimina
    const { error } = await supabase.from("Contratos").delete().eq("id", id);

    if (error) throw error;

    res.json({ message: "Contrato eliminado" });
  } catch (err) {
    next(err);
  }
};
