const express = require("express");
const enrollment = require("../controllers/enrollmentController.js");
const router = express.Router();

router.post("/", enrollment.enroll);
router.get("/participant/:id", enrollment.getClassesByParticipant);
router.get("/class/:id", enrollment.getParticipantsByClass);
router.delete("/", enrollment.cancelEnrollment);
module.exports = router;
