import React, { useEffect, useState } from "react";
import google from "../../assets/google.png";
import logo from "../../assets/logo.webp";
import axios from "axios";
import "./signup.css"; // Import CSS here for component styling
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const [file, setFile] = useState(null); // If file uploads are required later
  const [newusername, setnewusername] = useState("");
  const [newpassword, setnewpassword] = useState("");
  const [email, setemail] = useState("");
  const [companyname, setcompanyname] = useState("");
  const navigate = useNavigate();

  const Signup = async (e) => {
    e.preventDefault(); // Prevent page reload
    console.log("Signup triggered!");

    // Validate the input fields
    if (!newusername || !newpassword || !companyname || !email) {
      alert("Please fill out all fields.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/signup", {
        newusername,
        newpassword,
        companyname, // Corrected to match backend
      });
      console.log("Data sent successfully!", response.data);
      alert(response.data.message); // Show success message
      navigate("/"); // Redirect to login or home page after signup
    } catch (err) {
      console.error("Error signing up:", err);
      alert("Failed to sign up. Please try again.");
    }

    // Reset form after submission
    setnewusername("");
    setnewpassword("");
    setcompanyname("");
    setemail("");
  };

  useEffect(() => {
    console.log("Current form values:", { newusername, newpassword, companyname });
  }, [newusername, newpassword, companyname]);

  return (
    <div className="container">
      <div className="left-panel">
        <img src={logo} alt="Cloud Accounting Logo" className="logo" />
        <h2>Finance and Ease</h2>
        <p>
          Simplify your finances, focus on what matters.
          <br />
          FinEase - where accounting meets ease.
        </p>
      </div>

      <div className="right-panel">
        <form onSubmit={Signup}>
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter the username"
              value={newusername}
              onChange={(e) => setnewusername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Company Name</label>
            <input
              type="text"
              placeholder="Enter the company name"
              value={companyname}
              onChange={(e) => setcompanyname(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              placeholder="Enter the email"
              onChange={(e) => setemail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter the password"
              value={newpassword}
              onChange={(e) => setnewpassword(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Attach File (Optional)</label>
            <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          </div>

          <button type="submit" className="submit-btn">
            Sign up
          </button>

          <div className="or-container">
            <hr /> <span>or</span> <hr />
          </div>

          <button type="button" className="google-btn">
            <img src={google} alt="Google Logo" />
            Sign in with Google
          </button>

          <p className="signin-text">
            Already have an account?{" "}
            <a href="#" onClick={() => navigate("/login")}>
              Sign in
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
