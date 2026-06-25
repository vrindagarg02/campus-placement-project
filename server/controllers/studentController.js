const Student = require("../models/Student");


// GET ALL STUDENTS
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching students",
      error: error.message,
    });
  }
};


// ADD STUDENT
const addStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      rollNo,
      branch,
      cgpa,
      skills,
      phone,
      resume,
      placedStatus,
    } = req.body;

    if (!name || !email || !rollNo || !branch || cgpa === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, email, rollNo, branch and cgpa are required",
      });
    }

    const existingStudent = await Student.findOne({
      $or: [{ email }, { rollNo }],
    });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Student with this email or roll number already exists",
      });
    }

    const student = await Student.create({
      name,
      email,
      rollNo,
      branch,
      cgpa,
      skills,
      phone,
      resume,
      placedStatus,
    });

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding student",
      error: error.message,
    });
  }
};


// GET SINGLE STUDENT BY ID
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching student",
      error: error.message,
    });
  }
};


// UPDATE STUDENT
const updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      student: updatedStudent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating student",
      error: error.message,
    });
  }
};


// DELETE STUDENT
const deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      student: deletedStudent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting student",
      error: error.message,
    });
  }
};


module.exports = {
  getAllStudents,
  addStudent,
  getStudentById,
  updateStudent,
  deleteStudent,
};