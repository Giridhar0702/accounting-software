import React, { useEffect, useState } from "react";
import "./PurchaseTax.css";
import axios from "axios";
import HeaderBar from "./header.jsx";

const PurchaseList = () => {
  const [products, setProducts] = useState([]);
  const initialData = [
    {
      id: 1,
      date: "2024-10-16",
      purchaserGst: "27EFGHI5678J1Z7",
      voucherNo: "PUR/01",
      amount: 12000.0,
      gstRate: 18,
    },
    {
      id: 2,
      date: "2024-10-13",
      purchaserGst: "27JKLMN9123K1Z9",
      voucherNo: "PUR/02",
      amount: 5500.0,
      gstRate: 9,
    },
    {
      id: 3,
      date: "2024-10-12",
      purchaserGst: "27VWXYZ7890M1Z1",
      voucherNo: "PUR/03",
      amount: 8000.0,
      gstRate: 18,
    },
    {
      id: 4,
      date: "2024-10-10",
      purchaserGst: "27VWXYZ7890M1Z1",
      voucherNo: "PUR/04",
      amount: 9500.0,
      gstRate: 9,
    },
    {
      id: 5,
      date: "2024-10-09",
      purchaserGst: "27EFGHI5678J1Z7",
      voucherNo: "PUR/05",
      amount: 6700.0,
      gstRate: 18,
    },
  ];

  const [purchaseData] = useState(initialData);
  const [filteredData, setFilteredData] = useState(initialData);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const calculateGstAmount = (amount, gstRate) => {
    return (amount * gstRate) / 100;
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
      const gstAmount = (item.gst / 100) * item.amount;

      // Accumulate totals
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
    console.log(products);
  }, [products]);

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
              <th>Amount</th>
              <th>GST Rate (%)</th>
              <th>GST Amount</th>
              <th>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => {
              const gstAmount = calculateGstAmount(item.amount, item.gstRate);
              const totalAmount = item.amount + gstAmount;

              return (
                <tr key={item.id}>
                  <td>{item.dates}</td>
                  <td>PUR/{item.sno}</td>
                  <td>{Number(item.amount).toFixed(2)}</td>
                  <td>{item.gst}%</td>
                  <td>{((item.gst / 100) * item.amount).toFixed(2)}</td>
                  <td>
                    {(
                      Number(item.amount) +
                      (item.gst / 100) * item.amount
                    ).toFixed(2)}
                  </td>
                  {/* <td>{gstAmount.toFixed(2)}</td>
                  <td>{totalAmount.toFixed(2)}</td> */}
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
