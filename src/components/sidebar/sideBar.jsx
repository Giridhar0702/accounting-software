// import React from 'react';
// import './sideBar.css'
// import { useNavigate } from 'react-router-dom';
// import logo from '../../assets/logo.webp'

// function Sidebar({setroute}) {

//   const navigate = useNavigate()

//   return (
//     <div className="sidebar">
//       <div className="logo">
//         <img src={logo} alt="Cloud Accounting" />
//         <h2>DEMO</h2>
//       </div>
//       <div className='list'>
//         <nav>
//           <ul>
//             <li className='listelements' onClick={() => navigate('/dashboard')}>Dashboard</li>
//             <li className='listelements' onClick={() => navigate('sales-data')}>Sales</li>
//             <li className='listelements' onClick={() => navigate('expense')}>Expenses</li>
//             <li className='listelements' onClick={() => navigate('inventory')}>Inventory</li>
//             <li className='listelements' onClick={() => navigate('accounts')}>Accounts</li>
//             <li className='listelements' >Settings</li>
//             <li className='listelements' onClick={() => navigate('/')}>Logout</li>
//           </ul>
//         </nav>
//       </div>
//     </div>
//   );
// }

// export default Sidebar;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "../login/login";
import axios from "axios";

const Sidebar = ({ sidename }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("dashboard");
  
const [companyname,setcompanyname]=useState("")
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊", route:null},
    { id: "sales", label: "Sales", icon: "💰", route: "sales-data" },
    { id: "expenses", label: "Expenses", icon: "💵", route: "expense" },
    { id: "inventory", label: "Inventory", icon: "📦", route: "inventory" },
    { id: "accounts", label: "Accounts", icon: "📑", route: "accounts" },

    { id: "settings", label: "Settings", icon: "⚙️" },
    { id: "logout", label: "Logout", icon: "🚪", route: "/" },
  ];
  const navigate = useNavigate();

  const handleNavigation = (item) => {
    setActiveItem(item.id);

   
    
    if (item.route === null)
    {    
      navigate('/dashboard')
    }
    else {
      navigate(item.route);
    }
  };
  useEffect(()=>{
    const fetch=async ()=>{
    
      const response = await axios.post("http://localhost:5000/getcompany", {
        name:localStorage.getItem("username")
      });
      console.log(response.data.message[0].companyname)
      setcompanyname(response.data.message[0].companyname)
    }
    fetch()
  },[])

  return (
    <div
      style={{
        width: isCollapsed ? "80px" : "250px",
        height: "100vh",
        backgroundColor: "#ffffff",
        borderRight: "1px solid #e0e0e0",
        transition: "width 0.3s ease",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Logo Section */}
      <div
        style={{
          padding: "20px",
          borderBottom: "1px solid #e0e0e0",
          display: "flex",
          alignItems: "center",
          justifyContent: isCollapsed ? "center" : "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              backgroundColor: "#007bff",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "bold",
            }}
          >
            
          </div>
          {!isCollapsed && (
      <h2 style={{ margin: 0, fontSize: "18px" }}>{companyname}</h2>
          )}
        </div>
        {/* <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          style={{
            border: "none",
            background: "none", 
            cursor: "pointer",
            padding: "8px",
            display: isCollapsed ? "none" : "block",
          }}
        >
          {isCollapsed ? "→" : "←"}
        </button> */}
      </div>

      {/* Navigation Menu */}
      <nav
        style={{
          flex:1,
          overflowY: "auto",
          scrollbarWidth: "none",
          padding: "20px 10px",
        }}
      >
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {menuItems.map((item) => (
            <li
              key={item.id}
              onClick={() => handleNavigation(item)}
              style={{
                padding: "12px 16px",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor:
                  activeItem === item.id ? "#007bff" : "transparent",
                color: activeItem === item.id ? "#ffffff" : "#555555",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                transition: "all 0.2s ease",
                ":hover": {
                  backgroundColor:
                    activeItem === item.id ? "#007bff" : "#f5f5f5",
                },
              }}
            >
              <span style={{ fontSize: "20px" }}>{item.icon}</span>
              {!isCollapsed && <span>{item.label}</span>}
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile Section */}
      <div
        style={{
          padding: "20px",
          borderTop: "1px solid #e0e0e0",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: "#f0f0f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
          }}
        >
          👤
        </div>
        {!isCollapsed && (
          <div>
            <div style={{ fontWeight: 500 }}>{sidename}</div>
            <div style={{ fontSize: "12px", color: "#666" }}>Administrator</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
