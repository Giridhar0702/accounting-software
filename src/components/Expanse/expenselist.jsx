import React, { useEffect, useState } from "react";
import "./expenselist.css";
import axios from "axios";

function ExpensePage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [formData, setFormData] = useState({
    type: "",
    paidFrom: "",
    category: "",
    date: "",
    amount: "",
    description: "",
    gstTax: "",
    vendor: "",
    sellerGstId: "", // Add seller GST ID field to formData
  });

  const [isEditing, setIsEditing] = useState(false); // State for editing mode

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target; // Extract field name and value
    setFormData({
      ...formData, // Keep the existing fields
      [name]: value, // Update the specific field
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    console.log("Form Data being submitted:", formData); // Log formData to inspect the values

    try {
      const response = await axios.post("http://localhost:5000/add-expense", {
        formData, // Send formData object as expected by the backend
      });

      // Check if the response is successful
      if (response.status === 200) {
        console.log("Expense added successfully:", response.data);

        // Reset form data after successful submission
        setFormData({
          type: "",
          paidFrom: "",
          category: "",
          date: "",
          amount: "",
          description: "",
          gstTax: "",
          vendor: "",
          sellerGstId: "", // Reset seller GST ID
        });
      }
    } catch (err) {
      console.error(
        "Error adding expense:",
        err.response ? err.response.data : err.message
      );
    }
  };

  // Handle cancel button (if editing)
  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      type: "",
      paidFrom: "",
      category: "",
      date: "",
      amount: "",
      description: "",
      gstTax: "",
      vendor: "",
      sellerGstId: "", // Reset seller GST ID
    });
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/showexpense");
     
      
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [products]);

  // Calculate total
  const totalAmount = products.reduce(
    (total, expense) => total + (parseFloat(expense.amount) || 0),
    0
  );

  return (
    <div
      className="expense-page-container"
      style={{ overflowY: "scroll", height: "100vh", scrollbarWidth: "none" }}
    >
      <div className="add-expense">
        <h2>{isEditing ? "Edit Expense" : "Add Expense"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-fields">
            <input
              type="text"
              placeholder="Category"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              required
            />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
            <select
              name="paidFrom"
              value={formData.paidFrom}
              onChange={handleInputChange}
              required
            >
              <option value="" hidden>
                Paid From
              </option>
              <option value="Cash">Cash</option>
              <option value="Bank">Bank</option>
            </select>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="" hidden>
                GST
              </option>
              <option value="Office">Office</option>
              <option value="Tax Included">Tax Included</option>
              <option value="Tax Excluded">Tax Excluded</option>
            </select>

            <input
              type="number"
              placeholder="Amount"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              required
            />
            {formData.category === "Tax Included" && (
              <>
                <input
                  type="number"
                  placeholder="Tax"
                  name="gstTax"
                  value={formData.gstTax}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  placeholder="Seller GST ID"
                  name="sellerGstId"
                  value={formData.sellerGstId}
                  onChange={handleInputChange}
                  required
                />
              </>
            )}
            <input
              type="text"
              placeholder="Vendor/Payee"
              name="vendor"
              value={formData.vendor}
              onChange={handleInputChange}
              required
            />
            <textarea
              placeholder="Description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
            ></textarea>
          </div>

          <div className="button-group">
            <button type="submit" className="primary-button">
              Add Expense
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={handleCancel}
                className="secondary-button"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="expense-list">
        <h2>Expense List</h2>
        <div className="search-container">
          <input
            type="text"
            style={{ width: "30%" }}
            className="search-box"
            placeholder="Search Expenses..."
          />
        </div>
        <div className="table-container" style={{ paddingBottom: "15px" }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Category</th>
                <th>Vendor/Payee</th>
                <th>Amount</th>
                <th>GST</th>
                <th>Method</th>
                <th>Paid From</th>
            
                <th>Description</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {products.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.sno}</td>
                  <td>{expense.dates}</td>
                  <td>{expense.expensetype}</td>
                  <td>{expense.vendername}</td>
                  <td>{expense.amount}</td>
                  <td>{expense.gst === "0" ? "-" : expense.gst}</td>
                  <td>{expense.category}</td>
                  <td>{expense.paid}</td>
                  <td>{expense.descriptions}</td>
                  <td>
                    <div
                      onClick={() => handleDelete(expense.id)}
                      style={{
                        textDecoration: "underline",
                        fontSize: "13px",
                        color: "navy",
                      }}
                    >
                      Delete
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td
                    colSpan="10"
                    style={{ textAlign: "center", color: "gray" }}
                  >
                    No expenses found.
                  </td>
                </tr>
              )}
              <tr>
                <td colSpan="6" style={{ textAlign: "right" }}>
                  Total:
                </td>
                <td colSpan="2" style={{ textAlign: "center" }}>
                  {totalAmount.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ExpensePage;


