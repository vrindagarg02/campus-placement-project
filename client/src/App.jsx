import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Questions from "./pages/Questions";
import AddQuestion from "./pages/AddQuestion";
import "./App.css";

function App() {
  return (
    <div className="layout">
      <Navbar />

      <div className="page-container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/add-question" element={<AddQuestion />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;