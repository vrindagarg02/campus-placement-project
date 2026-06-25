const express = require("express");
const router = express.Router();

const {
  getAllStudents,
  addStudent,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

router.get("/", getAllStudents);       // get all students
router.post("/", addStudent);          // add student
router.get("/:id", getStudentById);    // get one student
router.put("/:id", updateStudent);     // update student
router.delete("/:id", deleteStudent);  // delete student

module.exports = router;