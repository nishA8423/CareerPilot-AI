import "./Dashboard.css";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Welcome to CareerPilot AI</h1>
      <p>Your personal AI-powered career dashboard</p>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h2>📄</h2>
          <h3>Resume Analyzer</h3>
          <p>Analyze your resume and improve it with AI.</p>
          <Link to="/resume-analyzer">
          <button>Analyze Resume</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>💼</h2>
          <h3>Job Matching</h3>
          <p>Find jobs according to your skills.</p>
          <Link to="/jobs">
          <button>Find Jobs</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>📊</h2>
          <h3>Skill Gap Analysis</h3>
          <p>Discover skills you need to improve.</p>
          <Link to="/skill-gap">
          <button>Check Skills</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>🎤</h2>
          <h3>Mock Interview</h3>
          <p>Practice interviews and improve confidence.</p>
          <Link to="/mock-interview">
          <button>Start Interview</button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;