import { useState } from "react";
import "./MockInterview.css";

function MockInterview() {
  const [role, setRole] = useState("");
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);

  const questions = {
    "Frontend Developer": [
      "What is HTML?",
      "What is CSS Flexbox?",
      "What is JavaScript?",
      "What is React?",
      "What is useState in React?"
    ],
    "Python Developer": [
      "What is Python?",
      "What is a list in Python?",
      "What is a dictionary?",
      "What is Django?",
      "What is OOP?"
    ],
    "Full Stack Developer": [
      "What is frontend development?",
      "What is backend development?",
      "What is React?",
      "What is Django REST Framework?",
      "What is MySQL?"
    ]
  };

  const handleNext = () => {
    if (!answer.trim()) {
      alert("Please write your answer first!");
      return;
    }

    setAnswers([...answers, answer]);
    setAnswer("");

    if (currentQuestion < questions[role].length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStarted(false);
      alert("Interview completed! Total answers: " + (answers.length + 1));
    }
  };

  const startInterview = () => {
    if (!role) {
      alert("Please select your target role!");
      return;
    }

    setCurrentQuestion(0);
    setAnswers([]);
    setAnswer("");
    setStarted(true);
  };

  return (
    <div className="interview-page">
      <h1>AI Mock Interview</h1>
      <p>Practice interview questions and improve your confidence.</p>

      {!started ? (
        <div className="interview-box">
          <h2>Start Your Interview</h2>

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">Select Your Role</option>
            <option>Frontend Developer</option>
            <option>Python Developer</option>
            <option>Full Stack Developer</option>
          </select>

          <button onClick={startInterview}>Start Interview</button>
        </div>
      ) : (
        <div className="question-box">
          <h2>Question {currentQuestion + 1} of {questions[role].length}</h2>

          <h3>{questions[role][currentQuestion]}</h3>

          <textarea
            placeholder="Write your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />

          <button onClick={handleNext}>
            {currentQuestion === questions[role].length - 1
              ? "Finish Interview"
              : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
}

export default MockInterview;