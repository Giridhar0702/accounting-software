import React, { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "../components/login/login.jsx";
// import Signup from "../signup.jsx";
import Forget from "../components/forgetPassword/forget.jsx"; // Update to match the actual path
import Dashboardlayout from './dashBoardroutes.jsx'
import LoginForm from "../components/login/signup.jsx";
import Iinvoice from "../components/invoice/invoice.jsx";

function App() {

  const[sidename,setsidename] = useState('')
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setsidename={setsidename} />} />
        <Route path="/forget" element={<Forget />} />
        <Route path="/signup" element={<LoginForm/>} />
        <Route path="/dashboard/*" element={<Dashboardlayout sidename={sidename} />} />
        <Route path="/invoice" element={<Iinvoice sidename={sidename} />} />


        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
