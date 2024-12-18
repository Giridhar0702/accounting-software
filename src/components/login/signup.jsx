import React, { useEffect, useState } from "react";
import google from "../../assets/google.png";
import logo from "../../assets/logo.webp";
import axios from "axios";
import "./signup.css"; // Import CSS here for component styling
import { useNavigate } from "react-router-dom";
import Login from "./login";

function LoginForm() {
  const [file, setFile] = useState(null);
  const [newusername, setnewusername] = useState("");
  const [newpassword, setnewpassword] = useState("");  // Fixed typo
  const [email, setemail] = useState("");
  const [companyname, setcompanyname] = useState("");
  const navigate = useNavigate();

  const Signup = async (e) => {
    e.preventDefault(); // Prevent page reload
    console.log('hii');
    
    // Validate the input fields
    if (!newusername || !newpassword || !companyname || !email) {
      alert("Please fill out all fields.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/signup", {
        newusername,
        newpassword
      });
      console.log("Data sent successfully!");
      navigate("/"); 
    } catch (err) {
      console.error("Error signing up:", err);
    }

    // Reset form after submission
    setnewusername("");
    setnewpassword("");
    setcompanyname("");
    setemail("");
  };

  useEffect(() => {
    console.log(newusername, newpassword);
  }, [newusername, newpassword]);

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
        <form > {/* Added onSubmit */}
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter the username"
              value={newusername}
              onChange={(e) => setnewusername(e.target.value)}

            />
          </div>

          <div className="input-group">
            <label>Company name</label>
            <input
              type="text"
              placeholder="Enter the company name"
              value={companyname}
              onChange={(e) => setcompanyname(e.target.value)}
              // required
            />
          </div>

          <div className="input-group">
            <label>Email address</label>
            <input
              type="email"
              value={email}
              placeholder="Enter the email"
              onChange={(e) => setemail(e.target.value)}
              // required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter the password"
              value={newpassword}
              onChange={(e) => setnewpassword(e.target.value)}
              // required
            />
          </div>

          <div className="input-group">
            <label>Attach File (Optional)</label>
            <input type="file" />
          </div>

          <button className="submit-btn" onClick={Signup}>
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
            <a href="#" onClick={() => navigate("/login")}>Sign in</a> {/* Updated */}
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
