import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "../components/login/login.jsx";
// import Signup from "../signup.jsx";
import Forget from "../components/forgetPassword/forget.jsx"; // Update to match the actual path
import Dashboardlayout from './dashBoardroutes.jsx'
import LoginForm from "../components/login/signup.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forget" element={<Forget />} />
        <Route path="/signup" element={<LoginForm/>} />
        <Route path="/dashboard/*" element={<Dashboardlayout/>} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
