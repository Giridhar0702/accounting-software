import React, { useEffect, useState } from 'react';
import './salesFrom.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SalesForm = () => {
  const navigate = useNavigate();
  
  // State for form fields
  const [formData, setFormData] = useState({
    customer: '',
    paidThrough: 'Cash',
    salesDate: '',
    contact: '',
    taxType: 'Inclusive',
    address: '',
  });

  // State for product rows with proper typing
  const [productRows, setProductRows] = useState([
    { id: '', name: '', unit: '', quantity: 0, price: 0, discount: 0, hsn: '', tax: 0, amount: 0 }
  ]);

  // Calculate totals
  const calculateTotals = () => {
    return productRows.reduce((acc, row) => {
      const amount = parseFloat(row.amount) || 0;
      const taxRate = parseFloat(row.hsn) || 0;
      const taxAmount = (amount * taxRate) / 100;
      
      return {
        totalTax: acc.totalTax + taxAmount,
        totalAmount: acc.totalAmount + amount
      };
    }, { totalTax: 0, totalAmount: 0 });
  };

  // Handle input change for form fields
  const handleFormInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Fetch product data based on product ID
  const fetchProductData = async (productId, index) => {
    if (!productId) return;
    
    try {
      const response = await axios.post('http://localhost:5000/addproduct', { data: productId });
      const product = response.data[0];
      
      if (product) {
        const updatedRows = productRows.map((row, rowIndex) => 
          rowIndex === index ? { 
            ...row,
            id: productId, 
            name: product.productname, 
            unit: product.units, 
            price: parseFloat(product.saleprice) || 0, 
            hsn: product.hsncode, 
            
            quantity: row.quantity || 1,
            amount: (parseFloat(product.saleprice) || 0) * (row.quantity || 1)
          } : row
        );
        setProductRows(updatedRows);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };

  // Handle input change for product rows
  const handleProductRowChange = (index, e) => {
    const { name, value } = e.target;
    const updatedRows = productRows.map((row, rowIndex) => {
      if (rowIndex === index) {
        const updatedRow = { ...row };
        
        if (name === 'id') {
          updatedRow.id = value;
          // Fetch product data when ID changes
          fetchProductData(value, index);
          return updatedRow;
        }
        
        if (name === 'quantity') {
          const newQuantity = parseFloat(value) || 0;
          updatedRow.quantity = newQuantity;
          updatedRow.amount = newQuantity * row.price;
        } else if (name === 'price') {
          const newPrice = parseFloat(value) || 0;
          updatedRow.price = newPrice;
          updatedRow.amount = row.quantity * newPrice;
        } else {
          updatedRow[name] = value;
        }
        
        return updatedRow;
      }
      return row;
    });
    
    setProductRows(updatedRows);
  };

  // Add a new product row
  const addProductRow = () => {
    setProductRows([
      ...productRows,
      { id: '', name: '', unit: '', quantity: 0, price: 0, discount: 0, hsn: '', tax: 0, amount: 0 }
    ]);
  };

  // Delete a product row
  const deleteProductRow = (index) => {
    const updatedRows = productRows.filter((_, rowIndex) => rowIndex !== index);
    setProductRows(updatedRows);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const totals = calculateTotals();
    console.log(productRows)
    const formDataToSend = {
      ...formData,
      products: productRows,
      totalTax: totals.totalTax,
      totalAmount: totals.totalAmount
    };

    try {
      const response = await axios.post('http://localhost:5000/insertsalesform', { data: formDataToSend });
      console.log('Form submitted successfully:', response);
      navigate('/invoice', { state: { saleId: response.data.saleId } });
    } catch (error) {
      console.error('Error submitting form:', error);
    }

  };

  // Get the calculated totals
  const totals = calculateTotals();

  return (
    <div className="sales-form">
      <header>
        <h2>Create Sales</h2>
        <button className="sales-button" onClick={() => navigate("/dashboard/sales-data")}>Sales</button>
      </header>
      <form className="form-section" onSubmit={handleSubmit}>
        {/* Customer and other general info */}
        <div className="form-row">
          <div className="form-group">
            <label>Customer*</label>
            <input
              type="text"
              name="customer"
              value={formData.customer}
              onChange={handleFormInputChange}
              placeholder="Enter customer name"
              required
            />
          </div>
          <div className="form-group">
            <label>Paid Through*</label>
            <select
              name="paidThrough"
              value={formData.paidThrough}
              onChange={handleFormInputChange}
              required
            >
              <option value="Cash">Cash</option>
              <option value="Banking">Banking</option>
            </select>
          </div>
          <div className="form-group">
            <label>Sales Date*</label>
            <input
              type="date"
              name="salesDate"
              value={formData.salesDate}
              onChange={handleFormInputChange}
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Contact</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleFormInputChange}
              placeholder="Contact no"
            />
          </div>
          <div className="form-group">
            <label>Tax Type</label>
            <select
              name="taxType"
              value={formData.taxType}
              onChange={handleFormInputChange}
            >
              <option value="Inclusive">Inclusive</option>
            </select>
          </div>
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleFormInputChange}
              placeholder="Address"
            />
          </div>
        </div>

        {/* Product section */}
        <div className="product-section">
          <div className="product-header">Products</div>
          {productRows.map((row, index) => (
            <div key={index} className="product-row">
              <input
                type="text"
                name="id"
                value={row.id}
                onChange={(e) => handleProductRowChange(index, e)}
                placeholder="Product ID"
              />
              <input
                type="text"
                name="name"
                value={row.name}
                onChange={(e) => handleProductRowChange(index, e)}
                placeholder="Product Name"
                readOnly
              />
              <input
                type="number"
                name="quantity"
                value={row.quantity}
                onChange={(e) => handleProductRowChange(index, e)}
                placeholder="Quantity"
                min="0"
              />
              <input
                type="number"
                name="price"
                value={row.price}
                onChange={(e) => handleProductRowChange(index, e)}
                placeholder="Price"
                readOnly
              />
              <div className="gst-input-container">
                <input
                  type="number"
                  name="tax"
                  value={row.hsn}
                  onChange={(e) => handleProductRowChange(index, e)}
                  placeholder="GST"
                  readOnly
                />
                <span className="percentage-symbol">%</span>
              </div>
              <input
                type="number"
                name="amount"
                value={row.amount}
                placeholder="Amount"
                readOnly
              />
              <button
                type="button"
                className="delete-row-button"
                onClick={() => deleteProductRow(index)}
              >
                Delete
              </button>
            </div>
          ))}
          <button type="button" className="add-row-button" onClick={addProductRow}>Add Row</button>
        </div>

        <div className="totals-section">
          <div className="totals-values">
            <p>Origin price:{totals.totalAmount.toFixed(2)-totals.totalTax.toFixed(2)}</p>
            <p>Tax: {totals.totalTax.toFixed(2)}</p>
            <p>Total amount: {totals.totalAmount.toFixed(2)}</p>
          </div>
        </div>
        <button type="submit" className="create-button" >Create</button>
      </form>
    </div>
  );
};

export default SalesForm;