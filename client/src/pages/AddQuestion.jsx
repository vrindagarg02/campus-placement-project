import { useState } from "react";

function AddQuestion() {
  const [formData, setFormData] = useState({
    title: "",
    topic: "",
    company: "",
    difficulty: "Easy",
    status: "Not Started",
    notes: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Question added successfully ✅");

        setFormData({
          title: "",
          topic: "",
          company: "",
          difficulty: "Easy",
          status: "Not Started",
          notes: "",
        });
      } else {
        setMessage(data.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      setMessage("Server error while adding question");
    }
  };

  return (
    <div className="page">
      <h1>Add Question</h1>
      <p style={{ marginBottom: "20px" }}>
        Yahan new DSA / aptitude / interview question add kar sakti ho.
      </p>

      <form className="question-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Question title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="topic"
          placeholder="Topic (e.g. Arrays, DP, OS)"
          value={formData.topic}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company (e.g. Amazon, TCS)"
          value={formData.company}
          onChange={handleChange}
        />

        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>Not Started</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <textarea
          name="notes"
          placeholder="Notes / approach / mistakes"
          rows="5"
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit">Add Question</button>
      </form>

      {message && <p className="form-message">{message}</p>}
    </div>
  );
}

export default AddQuestion;