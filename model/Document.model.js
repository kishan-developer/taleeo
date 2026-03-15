const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({

  title: String,

  fileUrl: String,

  batch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch"
  },

  uploadedAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Document", documentSchema);