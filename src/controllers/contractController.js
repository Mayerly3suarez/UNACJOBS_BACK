const { Contract } = require("../models");

exports.createContract = async (req, res, next) => {
  try {
    const { tipo, fechaInicio, fechaFin, userId } = req.body;
    if (!tipo || !fechaInicio || !fechaFin) return res.status(400).json({ error: "Faltan datos" });

    const contract = await Contract.create({ tipo, fechaInicio, fechaFin, userId: userId || req.user.id });
    res.status(201).json({ message: "Contrato creado", contract });
  } catch (err) {
    next(err);
  }
};

exports.getContracts = async (req, res, next) => {
  try {
    const where = {};
    if (req.query.userId) where.userId = req.query.userId;
    const contracts = await Contract.findAll({ where });
    res.json(contracts);
  } catch (err) {
    next(err);
  }
};

exports.updateContract = async (req, res, next) => {
  try {
    const contract = await Contract.findByPk(req.params.id);
    if (!contract) return res.status(404).json({ error: "Contrato no encontrado" });

    await contract.update(req.body);
    res.json({ message: "Contrato actualizado", contract });
  } catch (err) {
    next(err);
  }
};

exports.deleteContract = async (req, res, next) => {
  try {
    const contract = await Contract.findByPk(req.params.id);
    if (!contract) return res.status(404).json({ error: "Contrato no encontrado" });

    await contract.destroy();
    res.json({ message: "Contrato eliminado" });
  } catch (err) {
    next(err);
  }
};
