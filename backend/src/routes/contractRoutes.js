const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const validateContract = require("../middleware/validateContract")

const {
  createContract,
  getContracts,
  getContractById,
  updateContract,
  deleteContract
} = require("../controllers/contractController");

router.post("/", authMiddleware, createContract);
router.get("/", authMiddleware, getContracts);
router.get("/:id", authMiddleware, getContractById);
router.put("/:id", authMiddleware, updateContract);
router.delete("/:id", authMiddleware, deleteContract);
router.post("/", authMiddleware, validateContract, createContract);
router.put("/:id", authMiddleware, validateContract, updateContract);

module.exports = router;