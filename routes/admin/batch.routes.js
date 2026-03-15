const express = require("express");
const router = express.Router();
const batchController = require("../controllers/batchController");

router.post("/create", batchController.createBatch);

router.get("/", batchController.getAllBatches);

module.exports = router;