import React, { useEffect, useState } from 'react';
import './invoice.css';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const Iinvoice = ({sidename}) => {
  console.log(sidename)
const [companyname,setcompanyname]=useState("")
const location = useLocation();
const { saleId } = location.state || {};

useEffect(()=>{
  const fetch=async ()=>{
    console.log(localStorage.getItem("username"))
    const response = await axios.post("http://localhost:5000/getcompany", {
      name:localStorage.getItem("username")
    });
    console.log(response.data.message[0].companyname)
    setcompanyname(response.data.message[0].companyname)
  }
  fetch()
},[])
  return (
    <div className="invoice-container">
      <header className="invoice-header">
        <h1 className="invoice-logo">{companyname}</h1>
        <div className="invoice-actions">
          <button className="share-button">Share</button>
          <button className="print-button">Print</button>
        </div>
      </header>
      <main>
        <h2 className="invoice-title">Invoice</h2>
        <div className="invoice-details">
          <div className="detail-section">
            <h3>Customer</h3>
            <p>Ajith kumar</p>
            <p>786452235.</p>
          </div>
          <div className="detail-section">
            <h3>Shipped to</h3>
            <p>Sharuk courier service,</p>
            <p>erode,</p>
            <p>638054.</p>
          </div>
          <div className="detail-section">
            <h3>Invoice details</h3>
            <p>Invoice: OM78-98</p>
            <p>Date: 10-8-2024</p>
           
          </div>
        </div>
        <table className="invoice-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Item and description</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Rate(exl)</th>
              <th>Tax</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>
                wire<br />
                <span>HSN code: 20678</span>
              </td>
              <td>1000</td>
              <td>100.00</td>
              <td>100.00</td>
              <td>8%</td>
              <td>10000.00</td>
            </tr>
          </tbody>
        </table>
        <div className="totals-section">
          <div className="amount-words">
            Amount in words: <strong>Ten thousand and eight hundred</strong>
          </div>
          <div className="totals">
            <p>Subtotal: 10000.00</p>
            <p>CGST 4%: 400.00</p>
            <p>SGST 4%: 400.00</p>
            <p className="total">Total (₹): 10800.00</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Iinvoice;