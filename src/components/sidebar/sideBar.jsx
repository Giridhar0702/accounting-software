
import React from 'react';
import './sideBar.css'
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.webp'

function Sidebar({setroute}) {

  const navigate = useNavigate()

  return (
    <div className="sidebar">
      <div className="logo">
        <img src={logo} alt="Cloud Accounting" />
        <h2>DEMO</h2>
      </div>
      <div className='list'>
        <nav>
          <ul>
            <li className='listelements' onClick={() => navigate('/dashboard')}>Dashboard</li>
            <li className='listelements' onClick={() => navigate('sales-data')}>Sales</li>
            <li className='listelements' onClick={() => navigate('expense')}>Expenses</li>
            <li className='listelements' onClick={() => navigate('inventory')}>Inventory</li>
            <li className='listelements' onClick={() => navigate('accounts')}>Accounts</li>
            <li className='listelements' >Settings</li>
            <li className='listelements' onClick={() => navigate('/')}>Logout</li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Sidebar;