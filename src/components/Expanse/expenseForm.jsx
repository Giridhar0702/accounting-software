import React, { useState } from "react";
import "./createExpense.css";

function ExpensePage() {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      type: "Travel",
      paidFrom: "Cash",
      category: "Office",
      date: "2024-12-01",
      amount: "₹ 5000",
      description: "Taxi fare",
      receipt: null,
    },
    {
      id: 2,
      type: "Food",
      paidFrom: "Bank",
      category: "Tax Excluded",
      date: "2024-12-02",
      amount: "₹ 1200",
      description: "Client lunch",
      receipt: null,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentExpense, setCurrentExpense] = useState({
    id: "",
    type: "",
    paidFrom: "",
    category: "",
    date: "",
    amount: "",
    description: "",
    receipt: null,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentExpense((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setCurrentExpense((prev) => ({
      ...prev,
      receipt: file ? URL.createObjectURL(file) : null,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (isEditing) {
      setExpenses((prev) =>
        prev.map((expense) =>
          expense.id === currentExpense.id ? currentExpense : expense
        )
      );
    } else {
      setExpenses((prev) => [
        ...prev,
        { ...currentExpense, id: expenses.length + 1 },
      ]);
    }
    setIsEditing(false);
    setCurrentExpense({
      id: "",
      type: "",
      paidFrom: "",
      category: "",
      date: "",
      amount: "",
      description: "",
      receipt: null,
    });
  };

  const handleEditClick = (expense) => {
    setIsEditing(true);
    setCurrentExpense({ ...expense });
  };

  const handleDelete = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const handleCancel = () => {
    setIsEditing(false);
    setCurrentExpense({
      id: "",
      type: "",
      paidFrom: "",
      category: "",
      date: "",
      amount: "",
      description: "",
      receipt: null,
    });
  };

  const filteredExpenses = expenses.filter((expense) =>
    expense.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="expense-page-container">
      <div className="add-expense">
        <h2>{isEditing ? "Edit Expense" : "Add Expense"}</h2>
        <form onSubmit={handleSave}>
          <div className="form-fields">
            <input
              type="text"
              placeholder="Expense Type"
              name="type"
              value={currentExpense.type}
              onChange={handleInputChange}
              required
            />
            <select
              name="paidFrom"
              value={currentExpense.paidFrom}
              onChange={handleInputChange}
              required
            >
              <option value="">Paid From</option>
              <option value="Cash">Cash</option>
              <option value="Bank">Bank</option>
            </select>
            <select
              name="category"
              value={currentExpense.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Category</option>
              <option value="Office">Office</option>
              <option value="Tax Included">Tax Included</option>
              <option value="Tax Excluded">Tax Excluded</option>
            </select>
            <input
              type="date"
              name="date"
              value={currentExpense.date}
              onChange={handleInputChange}
              required
            />
            <input
              type="number"
              placeholder="Amount"
              name="amount"
              value={currentExpense.amount}
              onChange={handleInputChange}
              required
            />
            <textarea
              placeholder="Description"
              name="description"
              value={currentExpense.description}
              onChange={handleInputChange}
            ></textarea>
            <input
              type="file"
              onChange={handleFileChange}
              accept="image/*"
            />
          </div>
          <div className="button-group">
            <button type="submit" className="primary-button">
              {isEditing ? "Save" : "Add Expense"}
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
            className="search-box"
            placeholder="Search Expenses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Paid From</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Receipt</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.id}</td>
                  <td>{expense.type}</td>
                  <td>{expense.paidFrom}</td>
                  <td>{expense.category}</td>
                  <td>{expense.date}</td>
                  <td>{expense.amount}</td>
                  <td>{expense.description}</td>
                  <td>
                    {expense.receipt ? (
                      <img
                        src={expense.receipt}
                        alt="Receipt"
                        className="receipt-image"
                      />
                    ) : (
                      "No Receipt"
                    )}
                  </td>
                  <td>
                    <button onClick={() => handleEditClick(expense)}>Edit</button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(expense.id)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredExpenses.length === 0 && (
                <tr>
                  <td colSpan="10" style={{ textAlign: "center", color: "gray" }}>
                    No expenses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ExpensePage;