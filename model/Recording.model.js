const mongoose = require("mongoose");

const recordingSchema = new mongoose.Schema({

  title: String,

  videoUrl: String,

  batch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Recording", recordingSchema);