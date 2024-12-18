import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import './dashboard.css';
import { useNavigate } from 'react-router-dom';

const data = [
  { name: 'Goods Purchase', value: 45.35, color: '#FF6384' },
  { name: 'Employees Salary', value: 21.51, color: '#36A2EB' },
  { name: 'Transportation', value: 15.47, color: '#FFCE56' },
  { name: 'Rent', value: 10.97, color: '#4BC0C0' },
];
const itemsData = [
  { id: 1, name: 'Water bottle', qty: 50, units: "No's" },
  { id: 2, name: 'Bags', qty: 100, units: "No's" },
  { id: 3, name: '5MM Wire', qty: 1000, units: 'MTS' },
  { id: 4, name: 'Water bottle', qty: 50, units: "No's" },
  { id: 5, name: 'Water bottle', qty: 50, units: "No's" },
  { id: 6, name: 'Water bottle', qty: 50, units: "No's" },
];

const topProducts = [
  { id: 1, name: 'Basmati Rice', demand: '60%', sales: '45%' },
  { id: 2, name: 'Wheat', demand: '40%', sales: '29%' },
  { id: 3, name: 'Bathroom Essentials', demand: '25%', sales: '18%' },
  { id: 4, name: 'Snacks', demand: '30%', sales: '25%' },
  { id: 5, name: 'Cooking Oil', demand: '50%', sales: '35%' },
  { id: 6, name: 'Dairy Products', demand: '45%', sales: '40%' },
  { id: 7, name: 'Vegetables', demand: '55%', sales: '50%' },
  { id: 8, name: 'Frozen Foods', demand: '20%', sales: '15%' },
];

const transactions = [
  { description: 'Customer 1', method: 'Cash', date: '2024/04/01', amount: '+₹750.00' },
  { description: 'Vendor 20', method: 'Cash', date: '2024/03/29', amount: '-₹900.00' },
  { description: 'Rent', method: 'Online Banking', date: '2024/03/29', amount: '-₹2,000.00' },
  { description: 'Customer 2', method: 'Online Banking', date: '2024/03/27', amount: '+₹400.00' },
  { description: 'Vendor 1', method: 'Cash', date: '2024/03/26', amount: '-₹650.00' },
  { description: 'Travel', method: 'Cash', date: '2024/03/24', amount: '-₹150.00' },
  { description: 'Customer 3', method: 'Card', date: '2024/03/22', amount: '+₹500.00' },
  { description: 'Office Supplies', method: 'Online Banking', date: '2024/03/21', amount: '-₹300.00' },
  { description: 'Utilities', method: 'Online Banking', date: '2024/03/20', amount: '-₹1,000.00' },
  { description: 'Customer 4', method: 'Cash', date: '2024/03/19', amount: '+₹1,200.00' },
];

const Dashboard = () => {

  const navigate = useNavigate();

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
          <p>₹3,945.55 <span className="decline">↓ 15%</span></p>
        </div>
        <div className="summary-card">
          <h3  className="uit">Balance</h3>
          <p style={{color:'#007FFF'}}>₹5,502.45 <span className="growth">↑ 12.5%</span></p>
        </div>
      </div>

      <div className="dashboard-actions">
        <button className="action-btn" onClick={() => navigate('inventory')}>Add Product</button>
        <button className="action-btn" onClick={() => navigate('sales-data')}>Add Sales</button>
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
      <Cell key={`cell-${index} `} fill={entry.color}/>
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
              <th>Units</th>
            </tr>
          </thead>
          <tbody>
            {itemsData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>{item.units}</td>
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
              {transactions.map((transaction, index) => (
                <tr key={index}>
                  <td>{transaction.description}</td>
                  <td>{transaction.method}</td>
                  <td>{transaction.date}</td>
                  <td className={parseFloat(transaction.amount.replace(/[^0-9.-]+/g, '')) >= 0 ? 'positive-amount' : 'negative-amount'}>
                    {transaction.amount}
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