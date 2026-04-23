const mongoose = require("mongoose");

const contractSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  parties: [String],
  startDate: Date,
  endDate: Date,
  status: {
    type: String,
    enum: ["Draft", "Active", "Executed", "Expired"],
    default: "Draft",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  isDeleted: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Contract", contractSchema);