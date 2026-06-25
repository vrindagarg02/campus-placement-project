/*import { useEffect, useState } from "react";

function Questions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
const [statusFilter, setStatusFilter] = useState("All");
const [sortBy, setSortBy] = useState("newest");
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/questions");
        const data = await response.json();
        setQuestions(data);
      } catch (error) {
        console.log("Error fetching questions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/questions/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        setQuestions((prevQuestions) =>
          prevQuestions.filter((q) => q.id !== id)
        );
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (error) {
      console.log("Error deleting question:", error);
      alert("Server error while deleting question");
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setQuestions((prevQuestions) =>
      prevQuestions.map((q) =>
        q.id === id ? { ...q, status: newStatus } : q
      )
    );
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/questions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Status update failed");
      }
    } catch (error) {
      console.log("Error updating status:", error);
      alert("Server error while updating status");
    }
  };

  if (loading) {
    return (
      <div className="page">
        <h1>Questions</h1>
        <p>Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Questions</h1>
      <p style={{ marginBottom: "20px" }}>
        Yahan tere saare saved placement questions show honge.
      </p>

      {questions.length === 0 ? (
        <p>No questions added yet.</p>
      ) : (
        <div className="question-list">
          {questions.map((q) => (
            <div className="question-card" key={q.id}>
              <h3>{q.title}</h3>
              <p><strong>Topic:</strong> {q.topic}</p>
              <p><strong>Company:</strong> {q.company || "Not specified"}</p>
              <p><strong>Difficulty:</strong> {q.difficulty}</p>
              <p><strong>Status:</strong> {q.status}</p>
              <p><strong>Notes:</strong> {q.notes || "No notes"}</p>

              <div className="status-update-box">
                <select
                  value={q.status}
                  onChange={(e) => handleStatusChange(q.id, e.target.value)}
                >
                  <option>Not Started</option>
                  <option>In Progress</option>
                  <option>Done</option>
                </select>

                <button
                  className="update-btn"
                  onClick={() => handleUpdateStatus(q.id, q.status)}
                >
                  Update Status
                </button>
              </div>

              <button
                className="delete-btn"
                onClick={() => handleDelete(q.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Questions;*/
import { useEffect, useState } from "react";

function Questions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/questions");
        const data = await response.json();
        setQuestions(data);
      } catch (error) {
        console.log("Error fetching questions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/questions/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        setQuestions((prevQuestions) =>
          prevQuestions.filter((q) => q.id !== id)
        );
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (error) {
      console.log("Error deleting question:", error);
      alert("Server error while deleting question");
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setQuestions((prevQuestions) =>
      prevQuestions.map((q) =>
        q.id === id ? { ...q, status: newStatus } : q
      )
    );
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/questions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Status update failed");
      }
    } catch (error) {
      console.log("Error updating status:", error);
      alert("Server error while updating status");
    }
  };

  const filteredQuestions = questions
    .filter((q) => {
      const matchesSearch =
        q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (q.company || "").toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || q.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return b.id - a.id;
      if (sortBy === "oldest") return a.id - b.id;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return 0;
    });

  if (loading) {
    return (
      <div className="page">
        <h1>Questions</h1>
        <p>Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Questions</h1>
      <p style={{ marginBottom: "20px" }}>
        Yahan tere saare saved placement questions show honge.
      </p>

      <div className="question-controls">
        <input
          type="text"
          placeholder="Search by title, topic, company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Status</option>
          <option value="Not Started">Not Started</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="filter-select"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>

      {filteredQuestions.length === 0 ? (
        <p>No matching questions found.</p>
      ) : (
        <div className="question-list">
          {filteredQuestions.map((q) => (
            <div className="question-card" key={q.id}>
              <h3>{q.title}</h3>
              <p>
                <strong>Topic:</strong> {q.topic}
              </p>
              <p>
                <strong>Company:</strong> {q.company || "Not specified"}
              </p>
              <p>
                <strong>Difficulty:</strong> {q.difficulty}
              </p>
              <p>
                <strong>Status:</strong> {q.status}
              </p>
              <p>
                <strong>Notes:</strong> {q.notes || "No notes"}
              </p>

              <div className="status-update-box">
                <select
                  value={q.status}
                  onChange={(e) => handleStatusChange(q.id, e.target.value)}
                >
                  <option>Not Started</option>
                  <option>In Progress</option>
                  <option>Done</option>
                </select>

                <button
                  className="update-btn"
                  onClick={() => handleUpdateStatus(q.id, q.status)}
                >
                  Update Status
                </button>
              </div>

              <button
                className="delete-btn"
                onClick={() => handleDelete(q.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Questions;