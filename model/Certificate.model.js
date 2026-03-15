const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({

  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  },

  batch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch"
  },

  certificateUrl: String,

  issuedAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Certificate", certificateSchema);