import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name.trim() === "") {
      setError("Name is required");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Enter a valid email");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    if (!agree) {
      setError("Please accept Terms & Conditions");
      return;
    }

    setError("");
    alert("Registration successful!");
    navigate("/dashboard");
    
  };

  return (
    <div className="login-container">
      <h1>Create Account</h1>
      <p>Join CareerPilot AI today</p>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Create password"
          value={formData.password}
          onChange={handleChange}
        />

        <label className="terms">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <span>I agree to the Terms & Conditions</span>
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit">Sign Up</button>
      </form>

      <p className="help-text">
        Need help? <Link to="/login">Contact Support</Link>
      </p>

      <p className="terms-footer">
        By signing up, you agree to our Terms & Conditions.
      </p>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Signup;