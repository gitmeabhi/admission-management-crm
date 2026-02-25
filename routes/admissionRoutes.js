const express = require("express");
const router = express.Router();
const controller = require("../controllers/admissionController");

router.post("/allocate", controller.allocateSeat);
router.post("/fee", controller.markFeePaid);
router.post("/confirm", controller.confirmAdmission);

module.exports = router;