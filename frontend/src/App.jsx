import Dashboard from "./pages/Dashboard";
import Signup from "./pages/Signup";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import "./App.css";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import JobMatching from "./pages/JobMatching";
import SkillGap from "./pages/SkillGap";
import MockInterview from "./pages/MockInterview";

function Home() {
  return (
    <>
      <section className="hero">
        <h1>
          Build Your Career
          <span> With AI</span>
        </h1>

        <p>
          Analyze your resume, discover job opportunities
          and prepare for interviews with AI.
        </p>

        <button>Get Started</button>
      </section>

      <section className="features">
        <h2>Everything You Need to Build Your Career</h2>

        <div className="feature-container">
          <div className="feature-card">
            <h3>AI Resume Analyzer</h3>
            <p>Analyze your resume and get AI-powered suggestions.</p>
          </div>

          <div className="feature-card">
            <h3>Smart Job Matching</h3>
            <p>Discover jobs that match your skills and experience.</p>
          </div>

          <div className="feature-card">
            <h3>AI Mock Interview</h3>
            <p>Practice interviews and improve your confidence.</p>
          </div>
        </div>
      </section>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar title="CareerPilot AI" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="/jobs" element={<JobMatching />} />
        <Route path="/skill-gap" element={<SkillGap />} />
        <Route path="/mock-interview" element={<MockInterview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;