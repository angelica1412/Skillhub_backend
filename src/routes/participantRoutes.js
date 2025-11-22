const express = require("express");
const participant = require("../controllers/participantController.js");
const router = express.Router();

router.post("/", participant.create);
router.get("/", participant.findAll); 
router.get("/:id", participant.findOne);
router.put("/:id", participant.update);
router.delete("/:id", participant.delete);

module.exports = router;
