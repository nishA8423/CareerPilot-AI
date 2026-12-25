import { useState } from "react";
import "./ResumeAnalyzer.css";

function ResumeAnalyzer() {
  const [resume, setResume] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setResume(file);
    }
  };

  const handleAnalyze = () => {
    if (!resume) {
      alert("Please upload your resume first!");
      return;
    }

    alert("Resume uploaded successfully! AI analysis will be connected next.");
  };

  return (
    <div className="resume-page">
      <h1>AI Resume Analyzer</h1>

      <p>
        Upload your resume and get AI-powered suggestions
        to improve your career opportunities.
      </p>

      <div className="upload-box">
        <h2>Upload Your Resume</h2>

        <div className="upload-icon">📄</div>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
        />

        {resume && (
          <p className="file-name">
            Selected File: {resume.name}
          </p>
        )}

        <button onClick={handleAnalyze}>
          Analyze Resume
        </button>
      </div>

      <div className="resume-info">
        <h2>What will you get?</h2>

        <div className="resume-features">
          <div>
            <h3>📊 Resume Score</h3>
            <p>Understand your resume quality.</p>
          </div>

          <div>
            <h3>💡 Improvement Tips</h3>
            <p>Get suggestions to improve your resume.</p>
          </div>

          <div>
            <h3>🎯 Skill Analysis</h3>
            <p>Identify missing skills for your target role.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeAnalyzer;