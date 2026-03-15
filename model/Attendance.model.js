const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({

  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  },

  batch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch"
  },

  date: Date,

  status: {
    type: String,
    enum: ["Present", "Absent"]
  }

});

module.exports = mongoose.model("Attendance", attendanceSchema);