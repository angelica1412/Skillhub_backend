const express = require("express");
const classController = require("../controllers/classController.js");
const router = express.Router();


router.post("/", classController.create);
router.get("/", classController.findAll);
router.get("/:id", classController.findOne); 
router.put("/:id", classController.update);
router.delete("/:id", classController.delete);

module.exports = router;
