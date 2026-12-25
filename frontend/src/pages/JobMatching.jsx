import { useState } from "react";
import "./JobMatching.css";

function JobMatching() {
  const [skills, setSkills] = useState("");
  const [jobs, setJobs] = useState([]);

  const handleSearch = () => {
    if (skills.trim() === "") {
      alert("Please enter your skills!");
      return;
    }

    const sampleJobs = [
      {
        title: "React Developer",
        company: "Tech Solutions",
        skills: "React, JavaScript, HTML, CSS",
        package: "4-6 LPA"
      },
      {
        title: "Python Developer",
        company: "Code Technologies",
        skills: "Python, Django, MySQL",
        package: "5-7 LPA"
      },
      {
        title: "Full Stack Developer",
        company: "Digital Systems",
        skills: "React, Python, Django, MySQL",
        package: "6-8 LPA"
      }
    ];

    const userSkills = skills.toLowerCase().split(",").map(skill => skill.trim());

    const matchedJobs = sampleJobs.filter(job =>
      userSkills.some(skill => job.skills.toLowerCase().includes(skill))
    );

    setJobs(matchedJobs);
  };

  return (
    <div className="job-page">
      <h1>Smart Job Matching</h1>
      <p>Find jobs according to your technical skills.</p>

      <div className="job-search">
        <input
          type="text"
          placeholder="Enter skills (React, Python, MySQL)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <button onClick={handleSearch}>Find Jobs</button>
      </div>

      <div className="job-results">
        <h2>Recommended Jobs</h2>

        {jobs.length === 0 ? (
          <p>Enter your skills to find matching jobs.</p>
        ) : (
          jobs.map((job, index) => (
            <div className="job-card" key={index}>
              <h3>{job.title}</h3>
              <p>Company: {job.company}</p>
              <p>Required Skills: {job.skills}</p>
              <p>Package: {job.package}</p>
              <button>Apply Now</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default JobMatching;