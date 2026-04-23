const Contract = require("../models/Contract");

// CREATE
exports.createContract = async (req, res, next) => {
  try {
    const contract = await Contract.create({
      ...req.body,
      createdBy: req.user.id,
    });

    res.json(contract);
  } catch (err) {
    next(err);
  }
};

// GET ALL (PAGINATION)
exports.getContracts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const total = await Contract.countDocuments({ isDeleted: false });

    const contracts = await Contract.find({ isDeleted: false })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      data: contracts,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET ONE
exports.getContractById = async (req, res, next) => {
  try {
    const contract = await Contract.findById(req.params.id);
    res.json(contract);
  } catch (err) {
    next(err);
  }
};

// UPDATE (STATUS VALIDATION)
exports.updateContract = async (req, res, next) => {
  try {
    const contract = await Contract.findById(req.params.id);

    if (!contract)
      return res.status(404).json({ message: "Contract not found" });

    const validTransitions = {
      Draft: ["Active"],
      Active: ["Executed", "Expired"],
      Executed: [],
      Expired: [],
    };

    if (
      req.body.status &&
      !validTransitions[contract.status].includes(req.body.status)
    ) {
      return res.status(400).json({
        message: `Cannot change status from ${contract.status} to ${req.body.status}`,
      });
    }

    Object.assign(contract, req.body);

    await contract.save();

    res.json(contract);
  } catch (err) {
    next(err);
  }
};

// DELETE (SOFT)
exports.deleteContract = async (req, res, next) => {
  try {
    await Contract.findByIdAndUpdate(req.params.id, {
      isDeleted: true,
    });

    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};