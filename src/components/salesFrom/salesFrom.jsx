import React, { useState } from 'react';
import './salesFrom.css';
import { useNavigate } from 'react-router-dom';

const SalesForm = () => {
  const navigate = useNavigate();
  const [productRows, setProductRows] = useState([{ id: '', name: '', unit: '', quantity: 0, price: 0, discount: 0, hsn: '', tax: '', amount: 0 }]);

  const addProductRow = () => {
    setProductRows([...productRows, { id: '', name: '', unit: '', quantity: 0, price: 0, discount: 0, hsn: '', tax: '', amount: 0 }]);
  };

  const deleteProductRow = (index) => {
    const updatedRows = productRows.filter((_, rowIndex) => rowIndex !== index);
    setProductRows(updatedRows);
  };

  return (
    <div className="sales-form">
      <header>
        <h2>Create Sales</h2>
        <button className="sales-button" onClick={() => navigate("/dashboard/sales-data")}>Sales</button>
      </header>
      <form className="form-section">
        {/* Customer and other general info */}
        <div className="form-row">
          <div className="form-group">
            <label>Customer*</label>
            <select>
              <option>Select customer</option>
            </select>
          </div>
          <div className="form-group">
            <label>Type*</label>
            <select>
              <option>Cash</option>
            </select>
          </div>
          <div className="form-group">
            <label>Paid Through*</label>
            <select>
              <option>Cash</option>
            </select>
          </div>
          <div className="form-group">
            <label>Sales Date*</label>
            <input type="date" />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Contact</label>
            <input type="text" placeholder="Contact no" />
          </div>
          <div className="form-group">
            <label>Tax Type</label>
            <select>
              <option>Inclusive</option>
            </select>
          </div>
          <div className="form-group">
            <label>Due Days</label>
            <input type="number" defaultValue="0" />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input type="text" placeholder="Address" />
          </div>
        </div>

        {/* Product section */}
        <div className="product-section">
          {productRows.map((row, index) => (
            <div key={index} className="product-row">
              <input type="text" placeholder="Product ID" style={{ width: '80px' }} />
              <input type="text" placeholder="Product Name" />
              <select>
                <option>Select unit</option>
              </select>
              <input type="number" placeholder="Quantity" />
              <input type="number" placeholder="Price" />
              <input type="number" placeholder="Discount" />
              <input type="text" placeholder="HSN code" />
              <select>
                <option>Select Tax</option>
              </select>
              <input type="number" placeholder="Amount" />
              <button type="button" className="delete-row-button" onClick={() => deleteProductRow(index)}>Delete</button>
            </div>
          ))}
          <button type="button" className="add-row-button" onClick={addProductRow}>Add Row</button>
        </div>

        {/* Totals and Summary */}
        <div className="totals-section">
          <div className="form-group">
            <label>Adjustment</label>
            <input type="number" placeholder="0.00" />
          </div>
          <div className="totals-values">
            <p>Sub Tax: 0.00</p>
            <p>Tax: 0.00</p>
            <p>Adjustment: 0.00</p>
            <p>Round off: 0.00</p>
            <p>Total: 0.00</p>
          </div>
        </div>
        <button type="submit" className="create-button">Create</button>
      </form>
    </div>
  );
};

export default SalesForm;
