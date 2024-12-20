import React, { useEffect, useState } from 'react';
import './salesFrom.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SalesForm = () => {
  const navigate = useNavigate();
  const [productdata,setproductdata]=useState([])
 
  
  // State for form fields
  const [formData, setFormData] = useState({
    customer: '',
    paidThrough: 'Cash',
    salesDate: '',
    contact: '',
    taxType: 'Inclusive',
    address: '',
  });

  // State for product rows
  const [productRows, setProductRows] = useState([
    { id: '', name: '', unit: '', quantity: 0, price: 0, discount: 0, hsn: '', tax: '', amount: 0 }
  ]);

  // Handle input change for form fields
  const handleFormInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle input change for product rows
  const handleProductRowChange = (index, e) => {
    const { name, value } = e.target;
    const updatedRows = productRows.map((row, rowIndex) => 
      rowIndex === index ? { ...row, [name]: value } : row
    );
    axios.post('http://localhost:5000/addproduct', {data:value})
    .then(function (response) {
      console.log(response.data[0]);
      setproductdata(response.data[0])
      
    })
    .catch(function (error) {
      console.log(error);
      setproductdata([])
    });
    
    setProductRows(updatedRows);
  };

  // Add a new product row
  const addProductRow = () => {
    setProductRows([
      ...productRows,
      { id: '', name: '', unit: '', quantity: 0, price: 0, discount: 0, hsn: '', tax: '', amount: 0 }
    ]);
  };

  // Delete a product row
  const deleteProductRow = (index) => {
    const updatedRows = productRows.filter((_, rowIndex) => rowIndex !== index);
    setProductRows(updatedRows);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const formDataToSend = {
      ...formData,
      products: productdata
    };
    axios.post('http://localhost:5000/insertsalesform', {data:formDataToSend})
    .then(function (response) {
      console.log(response);
    })
    .catch(function (error) {
      console.log(error);
    });

    // Send data to the backend (replace with your API call)
    console.log('Form data to send:', formDataToSend);
    // Example: axios.post('/your-api-endpoint', formDataToSend)
  };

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
            />
          </div>
          <div className="form-group">
            <label>Paid Through*</label>
            <select
              name="paidThrough"
              value={formData.paidThrough}
              onChange={handleFormInputChange}
            >
              <option>Cash</option>
              <option>Banking</option>
            </select>
          </div>
          <div className="form-group">
            <label>Sales Date*</label>
            <input
              type="date"
              name="salesDate"
              value={formData.salesDate}
              onChange={handleFormInputChange}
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
              <option>Inclusive</option>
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
                value={productdata?.productname}
                onChange={(e) => handleProductRowChange(index, e)}
                placeholder="Product Name"
              />
               <input
                type="number"
                name="quantity"
                value={productdata?.units}
                onChange={(e) => handleProductRowChange(index, e)}
                placeholder="Quantity"
              />
              <input
                type="number"
                name="quantity"
                value={productdata?.saleprice}
                onChange={(e) => handleProductRowChange(index, e)}
                placeholder="Price"
              />
             
            
                <div className="gst-input-container">
  <input
    type="number"
    name="tax"
    value={productdata  ?.hsncode} // Ensure this refers to the correct tax value
    onChange={(e) => handleProductRowChange(index, e)}
    placeholder="GST"
  />
  <span className="percentage-symbol">%</span>
</div>

            
              <input
                type="number"
                name="amount"
                value={productdata?.saleprice * productdata?.units}
                onChange={(e) => handleProductRowChange(index, e)}
                placeholder="Amount"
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
           
            <p>Tax: 0.00</p>
           
            <p>Total amount: 0.00</p>
          </div>
        </div>
        <button type="submit" className="create-button">Create</button>
      </form>
    </div>
  );
};

export default SalesForm;
