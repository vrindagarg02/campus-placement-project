const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "questions.json");

// read helper
const readQuestions = () => {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, "[]");
      return [];
    }

    const data = fs.readFileSync(filePath, "utf-8").trim();

    if (!data) return [];

    const parsedData = JSON.parse(data);
    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.log("Error reading questions:", error);
    return [];
  }
};

// write helper
const writeQuestions = (questions) => {
  fs.writeFileSync(filePath, JSON.stringify(questions, null, 2));
};

// GET /api/questions
const getAllQuestions = (req, res) => {
  try {
    const questions = readQuestions();
    res.status(200).json(questions);
  } catch (error) {
    res.status(500).json({ message: "Error reading questions" });
  }
};

// POST /api/questions
const addQuestion = (req, res) => {
  try {
    const questions = readQuestions();

    const { title, topic, company, difficulty, status, notes } = req.body;

    if (!title || !topic) {
      return res.status(400).json({
        message: "Title and topic are required",
      });
    }

    const newQuestion = {
      id: Date.now(),
      title,
      topic,
      company: company || "",
      difficulty: difficulty || "Easy",
      status: status || "Not Started",
      notes: notes || "",
      revisionCount: 0,
      lastRevised: "",
      nextRevision: "",
    };

    questions.push(newQuestion);
    writeQuestions(questions);

    res.status(201).json({
      message: "Question added successfully",
      question: newQuestion,
    });
  } catch (error) {
    console.log("POST error:", error);
    res.status(500).json({ message: "Error adding question" });
  }
};

// PUT /api/questions/:id
const updateQuestion = (req, res) => {
  try {
    const questions = readQuestions();
    const id = Number(req.params.id);

    const index = questions.findIndex((q) => q.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Question not found" });
    }

    questions[index] = {
      ...questions[index],
      ...req.body,
    };

    writeQuestions(questions);

    res.status(200).json({
      message: "Question updated successfully",
      question: questions[index],
    });
  } catch (error) {
    console.log("PUT error:", error);
    res.status(500).json({ message: "Error updating question" });
  }
};

// DELETE /api/questions/:id
const deleteQuestion = (req, res) => {
  try {
    const questions = readQuestions();
    const id = Number(req.params.id);

    const filteredQuestions = questions.filter((q) => q.id !== id);

    if (filteredQuestions.length === questions.length) {
      return res.status(404).json({ message: "Question not found" });
    }

    writeQuestions(filteredQuestions);

    res.status(200).json({ message: "Question deleted successfully" });
  } catch (error) {
    console.log("DELETE error:", error);
    res.status(500).json({ message: "Error deleting question" });
  }
};

module.exports = {
  getAllQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
};