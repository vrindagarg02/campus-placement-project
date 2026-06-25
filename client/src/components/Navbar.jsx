import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>PlacePrep</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/questions">Questions</Link>
        <Link to="/add-question">Add Question</Link>
      </div>
    </nav>
  );
}

export default Navbar;