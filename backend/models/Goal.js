const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({

  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  thrustArea: {
    type: String,
    required: true,
  },

  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
  },

  uomType: {
    type: String,
    enum: ["numeric", "percentage", "timeline", "zero"],
  },

  target: {
    type: String,
  },

  weightage: {
    type: Number,
  },

  status: {
    type: String,
    default: "Not Started",
  },

  approved: {
    type: Boolean,
    default: false,
  },

  locked: {
    type: Boolean,
    default: false,
  },

  actualAchievement: {
    type: String,
    default: "",
  },

  managerComment: {
    type: String,
    default: "",
  },

}, {
  timestamps: true,
});

module.exports = mongoose.model("Goal", goalSchema);