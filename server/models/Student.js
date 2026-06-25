const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    rollNo: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    branch: {
      type: String,
      required: true,
      trim: true,
    },
    cgpa: {
      type: Number,
      required: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    phone: {
      type: String,
      trim: true,
    },
    resume: {
      type: String,
      default: "",
    },
    placedStatus: {
      type: String,
      enum: ["Not Placed", "Placed"],
      default: "Not Placed",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);