import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import './dashboard.css';

const data = [
  { name: 'Goods Purchase', value: 45.35, color: '#FF6384' },
  { name: 'Employees Salary', value: 21.51, color: '#36A2EB' },
  { name: 'Transportation', value: 15.47, color: '#FFCE56' },
  { name: 'Rent', value: 10.97, color: '#4BC0C0' },
];

const Dashboard = () => {
  const [totalExpense, setTotalExpense] = useState(0);  // State to store total expense
  const [itemsData, setItemsData] = useState([]); // Added state for items data
  const [topProducts, setTopProducts] = useState([]); // Added state for top products
  const [transactions, setTransactions] = useState([]); // Added state for transactions
  const [Products, setProducts] = useState([]); // Added state for transactions
  const [expense, setexpense] = useState([]); // Added state for transactions
  const navigate = useNavigate();

  // Fetch total expenses from the backend
  const fetchTotalExpense = async () => {
    try {
      const response = await axios.get('http://localhost:5000/total-expense'); // Adjust this API route
      if (response.status === 200) {
        setTotalExpense(response.data.totalExpense); // Update the state with the fetched total
      }
    } catch (error) {
      console.error('Error fetching total expense:', error);
    }
  };
  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/products");
      console.log(response.data);
      setProducts(response.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // Mock data for items, top products, and transactions
  const fetchMockData = () => {
    setItemsData([
      { id: 1, name: 'Product 1', qty: 100, price: '50' },
      { id: 2, name: 'Product 2', qty: 50, price: '100' },
      { id: 3, name: 'Product 3', qty: 75, price: '28' },
    ]);

    setTopProducts([
      { id: 1, name: 'Product 1', demand: '80%', sales: '₹10,000' },
      { id: 2, name: 'Product 2', demand: '65%', sales: '₹7,500' },
      { id: 3, name: 'Product 3', demand: '50%', sales: '₹5,000' },
    ]);

    setTransactions([
      { description: 'Purchase of goods', method: 'Credit', date: '2024-12-24', amount: '₹5,000' },
      { description: 'Salary payment', method: 'Debit', date: '2024-12-23', amount: '₹2,000' },
      { description: 'Transportation cost', method: 'Credit', date: '2024-12-22', amount: '₹1,500' },
    ]);
  };

  const fetchexpense = async () => {
    try {
      const response = await axios.get("http://localhost:5000/showexpense");
     
      console.log(response.data);
      
      setexpense(response.data)
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchTotalExpense();  // Fetch total expense on component mount
    fetchMockData(); // Fetch mock data for items, top products, and transactions
    fetchProducts();
    fetchexpense();
  }, []);


  

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
      </header>

      <div className="dashboard-summary">
        <div className="summary-card">
          <h3 className="uit">Incomes</h3>
          <p>₹9,450.00 <span className="growth">↑ 27%</span></p>
        </div>
        <div className="summary-card">
          <h3 className="uit">Expenses</h3>
          <p>₹{totalExpense.toFixed(2)} <span className="decline">↓ 15%</span></p> {/* Display the total expense */}
        </div>
        <div className="summary-card">
          <h3 className="uit">Balance</h3>
          <p style={{ color: '#007FFF' }}>₹5,502.45 <span className="growth">↑ 12.5%</span></p>
        </div>
      </div>

      <div className="dashboard-actions">
        <button className="action-btn" onClick={() => navigate('inventory')}>Add Product</button>
        <button className="action-btn" onClick={() => navigate('sales-form')}>Add Sales</button>
        <button className="action-btn" onClick={() => navigate('expense')} >Add Expense</button>
      </div>

      <div className="charts-section">
        <div className="tiut">
          <div className="pie-chart-container">
            <h3>Expenses by Category</h3>
            <PieChart width={400} height={400}>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={120}
                innerRadius={60}  // Add this line to create a white circle in the center
                fill="#8884d8"
                dataKey="value"
                label
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>
          <div className="category-list">
            <h3>Category Breakdown</h3>
            <ul>
              {data.map((item, index) => (
                <li key={index} className="category-item">
                  <span
                    className="category-color"
                    style={{ backgroundColor: item.color }}
                  ></span>
                  {item.name} - <strong>{item.value}%</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="items-table">
          <h3>Items Table</h3>
          <table className="styled-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Items</th>
                <th>Qty</th>
                <th>price</th>
              </tr>
            </thead>
            <tbody>
              {Products.map((item) => (
                <tr key={item.id}>
                  <td>{item.productid}</td>
                  <td>{item.productname}</td>
                  <td>{item.units}</td>
                  <td>{item.saleprice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="top-products">
        <h3>Top Products</h3>
        <div className="scrollable-table">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Demand</th>
                <th>Sales</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id.toString().padStart(2, '0')}</td>
                  <td>{product.name}</td>
                  <td className="demand-bar"><div style={{ width: product.demand }}></div></td>
                  <td>{product.sales}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="last-transactions">
        <h3>Last transactions</h3>
        <div className="scrollable-table">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Method</th>
                <th>Date</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {expense.map((transaction, index) => (
                <tr key={index}>
                  <td>{transaction.expensetype}</td>
                  <td>{transaction.paid}</td>
                  <td>{transaction.dates}</td>
                  <td style={{color:'red'}} >
                    - {transaction.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;