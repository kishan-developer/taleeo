const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  startTime: String,
  endTime: String,

  startDate: Date,
  endDate: Date,

  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  }]

});

module.exports = mongoose.model("Batch", batchSchema);