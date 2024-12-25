import React, { useEffect, useState } from "react";
import "./PurchaseTax.css";
import axios from "axios";
import HeaderBar from "./header.jsx";

const PurchaseList = () => {
  const [products, setProducts] = useState([]);
  const initialData = [];

  const [purchaseData] = useState(initialData);
  const [filteredData, setFilteredData] = useState(initialData);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const calculateGstAmount = (amount, gstRate) => {
    console.log(gstRate)
    return gstRate;
  };

  const totalGstAmount = filteredData.reduce((total, item) => {
    return total + calculateGstAmount(item.amount, item.gstRate);
  }, 0);

  const totalCostAmount = filteredData.reduce((total, item) => {
    return total + item.amount + calculateGstAmount(item.amount, item.gstRate);
  }, 0);

  const handleDateFilter = () => {
    const filtered = purchaseData.filter((item) => {
      const itemDate = new Date(item.dates);
      const startDate = fromDate ? new Date(fromDate) : null;
      const endDate = toDate ? new Date(toDate) : null;

      return (
        (!startDate || itemDate >= startDate) &&
        (!endDate || itemDate <= endDate)
      );
    });
    setFilteredData(filtered);
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/accountspurchase"
      );
      setProducts(response.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const totals = products.reduce(
    (acc, item) => {
      const gstAmount = item.gst * 1;
      acc.totalGST += gstAmount;
      return acc;
    },
    {
      totalAmount: 0,
      totalGST: 0,
      totalIncludingGST: 0,
    }
  );

  useEffect(() => {
    fetchProducts();
  }, []); // Remove products from dependency array

  return (
    <div
      className="main-container"
      style={{ height: "100vh", overflowY: "scroll", scrollbarWidth: "none" }}
    >
      <div className="purchase-list-container">
        <header className="header">
          <h2>Purchase Tax Summary Report</h2>
        </header>
        <HeaderBar />
        <div className="date-filter">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            placeholder="Start Date"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            placeholder="End Date"
          />
          <button onClick={handleDateFilter}>Generate</button>
        </div>

        <table className="purchase-table" style={{marginBottom:'1rem'}}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Voucher No</th>
              <th>Seller GST ID </th>
              <th>GST Amount</th>
              <th>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => {
              const gstAmount = calculateGstAmount(item.amount, item.gst);
              const totalAmount = item.amount + gstAmount;
              return (
                <tr key={item.id}>
                  <td>{item.dates}</td>
                  <td>PUR/{item.sno}</td>
                  <td>{item.seller_id}</td>
                  <td>{item.gst}</td>
                  <td>{item.amount}</td>
                </tr>
              );
            })}

            <tr>
              <td colSpan="3">
                <strong>Total</strong>
              </td>
              <td></td>
              <td style={{color:'red', fontWeight:'bold'}}>{totals.totalGST.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PurchaseList;