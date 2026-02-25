const express = require("express");
const router = express.Router();
const controller = require("../controllers/masterController");
const { checkRole } = require("../middleware/roleMiddleware");

router.post("/program", checkRole("Admin"), controller.createProgram);
router.post("/quota", checkRole("Admin"), controller.createQuota);

module.exports = router;