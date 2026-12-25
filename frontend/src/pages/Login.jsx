import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

 function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    alert("Login successful!");
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <h1>Welcome Back!</h1>
      <p>Login to your CareerPilot AI account</p>

      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Enter your email" />
        <input type="password" placeholder="Enter your password" />

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default Login;