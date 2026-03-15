const Batch = require("../models/Batch");

exports.createBatch = async (req, res) => {
  try {

    const batch = await Batch.create(req.body);

    res.status(201).json({
      success: true,
      batch
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getAllBatches = async (req, res) => {

  const batches = await Batch.find().populate("students");

  res.json(batches);

};