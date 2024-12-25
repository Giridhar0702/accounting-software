import React, { useState } from "react";
import google from "../../assets/google.png";
import logo from "../../assets/logo.webp";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login({setsidename}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/login", {
        username,
        password,
      });
      if (response.data.length > 0) {
        navigate("/dashboard");
        localStorage.setItem("username",username)
        setsidename(username);
      } else {
        alert("Login failed, please try again.");
      }
    } catch (err) {
      console.error("Error logging in:", err);
    }

    setUsername("");
    setPassword("");
  };

  return (
    <div className="login-container">
      <div className="left-section">
        <img src={logo} alt="Company Logo" className="logo" />
        <h2>Finance and Ease</h2>
        <p>
          Simplify your finances, focus on what matters.
          <br />
          FinEase - where accounting meets ease.
        </p>
      </div>

      <div className="right-section">
        <form onSubmit={handleSubmit}>
          <h3>Username or email</h3>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <h3>Password</h3>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div
            type="button"
            className="forgot-password"
            onClick={() => navigate("/forget")}
          >
            Forget password?
          </div>

          <button type="submit" className="sign-in-btn">
            Sign in
          </button>

          <button type="button" className="google-signin">
            <img src={google} alt="Google Logo" className="google-logo" />
            Sign in with Google
          </button>

          <div className="create-account">
            <span>Don't have an account? </span>
            <div
              type="button"
              className="create-account-btn"
              onClick={() => navigate("/signup")}
            >
              Create New Account
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
