// SalesTaxSummary.js
import React, { useState } from 'react';
import './salesTax.css';
import HeaderBar from '../purchaseTax/header';

const SalesTaxSummary = () => {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  const data = [
    { id: 1, date: '16-10-2024', voucherNo: 'INV/01', account: 'Customer1', voucher: 5480.00, taxType: 'IGST 18%', taxAmount: 986.4 },
    { id: 2, date: '13-10-2024', voucherNo: 'INV/02', account: 'Customer1', voucher: 5480.00, taxType: 'SGST 9%', taxAmount: 493.2 },
    { id: 3, date: '13-10-2024', voucherNo: 'INV/02', account: 'Customer1', voucher: 5480.00, taxType: 'CGST 9%', taxAmount: 493.2 },
    { id: 4, date: '10-10-2024', voucherNo: 'INV/03', account: 'Customer2', voucher: 5480.00, taxType: 'IGST 18%', taxAmount: 986.4 },
    { id: 5, date: '9-10-2024', voucherNo: 'INV/04', account: 'Vendor 1', voucher: 7500.00, taxType: 'SGST 9%', taxAmount: 572.03 },
    { id: 6, date: '6-10-2024', voucherNo: 'INV/04', account: 'Vendor 1', voucher: 7500.00, taxType: 'CGST 9%', taxAmount: 572.03 },
  ];

  const calculateTotalTax = () => {
    return data.reduce((total, item) => total + item.taxAmount, 0).toFixed(2);
  };

  const handleFilter = () => {
    const filtered = data.filter((item) => {
      const itemDate = new Date(item.date.split('-').reverse().join('-'));
      const startDate = fromDate ? new Date(fromDate) : null;
      const endDate = toDate ? new Date(toDate) : null;
      return (
        (!startDate || itemDate >= startDate) &&
        (!endDate || itemDate <= endDate)
      );
    });
    setFilteredData(filtered);
  };

  return (
    <div className='main=container'>
    <div className="app-container">
      

      <main className="main-content">
        <header className="sales-summary-header">
          <h2>Sales Tax Summary Report</h2>
        </header>
      <HeaderBar/>

        <div className="date-filter-container">
          <input 
            type="date" 
            value={fromDate} 
            onChange={(e) => setFromDate(e.target.value)} 
            placeholder="Start Date" 
            className="date-input"
          />
          <input 
            type="date" 
            value={toDate} 
            onChange={(e) => setToDate(e.target.value)} 
            placeholder="End Date" 
            className="date-input"
          />
          <button onClick={handleFilter} className="filter-button">Generate</button>
        </div>

        <div className="table-wrapper">
          <div className="table-header-row">
            <div className="table-header-cell">Date</div>
            <div className="table-header-cell">Voucher No</div>
            <div className="table-header-cell">Account</div>
            <div className="table-header-cell">Voucher</div>
            <div className="table-header-cell">Tax Type</div>
            <div className="table-header-cell">Tax Amount</div>
          </div>

          {(filteredData.length > 0 ? filteredData : data).map((item) => (
            <div key={item.id} className="table-data-row">
              <div className="table-data-cell">{item.date}</div>
              <div className="table-data-cell">{item.voucherNo}</div>
              <div className="table-data-cell">{item.account}</div>
              <div className="table-data-cell">{item.voucher.toFixed(2)}</div>
              <div className="table-data-cell">{item.taxType}</div>
              <div className="table-data-cell">{item.taxAmount.toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="total-tax-summary">
          <span className="total-tax-label">Total Tax:</span>
          <span className="total-tax-value">{calculateTotalTax()}</span>
        </div>
      </main>
    </div>
    </div>
  );
};
export default SalesTaxSummary;
