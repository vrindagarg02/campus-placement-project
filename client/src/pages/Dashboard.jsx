import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/questions");
        const data = await response.json();
        setQuestions(data);
      } catch (error) {
        console.log("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const totalQuestions = questions.length;
  const doneCount = questions.filter((q) => q.status === "Done").length;
  const inProgressCount = questions.filter(
    (q) => q.status === "In Progress"
  ).length;
  const notStartedCount = questions.filter(
    (q) => q.status === "Not Started"
  ).length;

  const chartData = [
    { name: "Done", value: doneCount },
    { name: "In Progress", value: inProgressCount },
    { name: "Not Started", value: notStartedCount },
  ];

  const COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

  if (loading) {
    return (
      <div className="page">
        <h1>Dashboard</h1>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p style={{ marginBottom: "20px" }}>
        Placement prep ka quick overview yahan dikhega.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{totalQuestions}</h2>
          <p>Total Questions</p>
        </div>

        <div className="stat-card">
          <h2>{doneCount}</h2>
          <p>Done</p>
        </div>

        <div className="stat-card">
          <h2>{inProgressCount}</h2>
          <p>In Progress</p>
        </div>

        <div className="stat-card">
          <h2>{notStartedCount}</h2>
          <p>Not Started</p>
        </div>
      </div>

      <div className="dashboard-chart-section">
        <h2>Status Overview</h2>

        {totalQuestions === 0 ? (
          <p>No data to show in chart yet.</p>
        ) : (
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  dataKey="value"
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="dashboard-section">
        <h2>Recent Questions</h2>

        {questions.length === 0 ? (
          <p>No questions added yet.</p>
        ) : (
          <div className="question-list">
            {questions
              .slice(-3)
              .reverse()
              .map((q) => (
                <div className="question-card" key={q.id}>
                  <h3>{q.title}</h3>
                  <p>
                    <strong>Topic:</strong> {q.topic}
                  </p>
                  <p>
                    <strong>Status:</strong> {q.status}
                  </p>
                  <p>
                    <strong>Difficulty:</strong> {q.difficulty}
                  </p>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;