import React from 'react';
import './salesList.css';
import { useNavigate } from 'react-router-dom';


const salesData = [
  { id: 1, customer: 'Giridhar', type: 'Cash', amount: 50000, date: '11-10-2024' },
  { id: 2, customer: 'Monish', type: 'Cash', amount: 5000, date: '12-10-2024' },
  { id: 3, customer: 'Kumar', type: 'Cash', amount: 50, date: '12-10-2024' },
  { id: 4, customer: 'Girija', type: 'Cash', amount: 50, date: '13-10-2024' },
  { id: 5, customer: 'Monisha', type: 'Cash', amount: 20000, date: '14-10-2024' },
  { id: 6, customer: 'Niranjan', type: 'Cash', amount: 30000, date: '15-10-2024' },
  { id: 7, customer: 'Niranji', type: 'Cash', amount: 4300, date: '16-10-2024' },
  { id: 8, customer: 'Rishi', type: 'Cash', amount: 98000, date: '17-10-2024' },
];

const   SalesList = () => {
  const navigate = useNavigate();
 
  const totalAmount = salesData.reduce((acc, sale) => acc + sale.amount, 0);

  return (
    <div className="container">
     
      <main className="content">
        <header className="header">
          <h1>Sales List</h1>
          
          <button className="new-button"  onClick={()=>navigate("/dashboard/sales-form")}>+ New</button>
        </header>

        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Customer</th>
              <th>Type</th>
              <th>Total Amount</th>
              <th>Date</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {salesData.map((sale, index) => (
              <tr key={sale.id}>
                <td>{index + 1}</td>
                <td>{sale.customer}</td>
                <td>{sale.type}</td>
                <td>₹{sale.amount.toLocaleString()}</td>
                <td>{sale.date}</td>
                <td><a href="#" className="edit-link">Edit</a></td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Display total amount */}
        <div className="total-amount">
          <strong>Total Amount: </strong> ₹{totalAmount.toLocaleString()}
        </div>

        {/* Pagination */}
        
      </main>
    </div>
  );
};

export default SalesList;
