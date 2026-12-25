import { useState } from "react";
import "./SkillGap.css";

function SkillGap() {
  const [skills, setSkills] = useState("");
  const [role, setRole] = useState("");
  const [missingSkills, setMissingSkills] = useState([]);

  const handleAnalyze = () => {
    if (!skills.trim() || !role) {
      alert("Please enter your skills and select a target role!");
      return;
    }

    const requiredSkills = {
      "Frontend Developer": [
        "HTML", "CSS", "JavaScript", "React", "Git"
      ],
      "Backend Developer": [
        "Python", "Django", "SQL", "REST API", "Git"
      ],
      "Full Stack Developer": [
        "HTML", "CSS", "JavaScript", "React",
        "Python", "Django", "MySQL", "Git"
      ]
    };

    const userSkills = skills
      .toLowerCase()
      .split(",")
      .map(skill => skill.trim());

    const missing = requiredSkills[role].filter(
      skill => !userSkills.includes(skill.toLowerCase())
    );

    setMissingSkills(missing);
  };

  return (
    <div className="skill-page">
      <h1>Skill Gap Analysis</h1>
      <p>Discover which skills you need to learn for your dream job.</p>

      <div className="skill-box">
        <label>Enter Your Current Skills</label>

        <input
          type="text"
          placeholder="Example: Python, HTML, CSS"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <label>Select Your Target Role</label>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">Choose a role</option>
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>Full Stack Developer</option>
        </select>

        <button onClick={handleAnalyze}>Analyze Skills</button>
      </div>

      {missingSkills.length > 0 && (
        <div className="skill-results">
          <h2>Skills You Need to Learn</h2>

          {missingSkills.map((skill, index) => (
            <p key={index}>📌 {skill}</p>
          ))}
        </div>
      )}

      {missingSkills.length === 0 && role && skills.trim() && (
        <div className="skill-results">
          <h2>Great! No missing skills found.</h2>
        </div>
      )}
    </div>
  );
}

export default SkillGap;