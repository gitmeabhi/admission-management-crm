const express = require("express");
const router = express.Router();
const controller = require("../controllers/applicantController");

router.post("/", controller.createApplicant);
router.put("/documents/:id", controller.updateDocuments);

module.exports = router;