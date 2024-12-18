import React, { useEffect, useState } from 'react';
import './header.css';
import { useLocation, useNavigate } from 'react-router-dom';

const HeaderBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // State to track the active tab
  const [activeTab, setActiveTab] = useState('Sales');

  // Set the active tab based on the current route
  useEffect(() => {
    if (location.pathname.includes('SalesTaxSummary')) {
      setActiveTab('Sales');
    } else if (location.pathname.includes('PurchaseTaxSummary')) {
      setActiveTab('Purchase');
    }
  }, [location.pathname]);

  // Handle tab click
  const handleTabClick = (tab, path) => {
    setActiveTab(tab);
    navigate(path);
  };

  return (
    <div className="header-bar">
      <button
        className={`tab-button ${activeTab === 'Sales' ? 'active' : ''}`}
        onClick={() => handleTabClick('Sales', '/dashboard/SalesTaxSummary')}
      >
        Sales
      </button>
      <button
        className={`tab-button ${activeTab === 'Purchase' ? 'active' : ''}`}
        onClick={() => handleTabClick('Purchase', '/dashboard/PurchaseTaxSummary')}
      >
        Purchase
      </button>
    </div>
  );
};

export default HeaderBar;
