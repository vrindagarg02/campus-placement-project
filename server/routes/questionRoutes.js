const express = require("express");
const router = express.Router();

const {
  getAllQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
} = require("../controllers/questionController");

router.get("/", getAllQuestions);
router.post("/", addQuestion);
router.put("/:id", updateQuestion);
router.delete("/:id", deleteQuestion);

module.exports = router;