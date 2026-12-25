import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar(props) {
  return (
    <nav>
      <div className="brand">
        <span className="brand-icon">✦</span>
        <h2>{props.title}</h2>
      </div>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li>Resume Analyzer</li>
        <li>Jobs</li>
        <li><Link to="/login">Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;