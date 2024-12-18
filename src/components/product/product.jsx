import React, { useState, useEffect } from "react";
import "./product.css";
import axios from "axios";

function Product() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({
    id: "",
    name: "",
    units: "",
    purchase: "",
    salesPrice: "",
    hsnCode: "",
  });

  const [id, setId] = useState('');
  const [name, setname] = useState('');
  const [units, setunits] = useState('');
  const [salesprice, setsalesprice] = useState('');
  const [purchaseprice, setpurchaseprice] = useState('');
  const [hsncode, sethsncode] = useState('');

  console.log(id, name, units, salesprice, purchaseprice, hsncode);

  // Fetch products when the component mounts
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/inventory");
        setProducts(response.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  // Handle input changes for product fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentProduct((prev) => ({ ...prev, [name]: value }));
  };

  // Handle the form submission for adding/updating products
  const handleSave = async (e) => {
    e.preventDefault();
    console.log("Submitting product:", currentProduct);

    try {
      const url = isEditing
        ? `http://localhost:5000/inventory/${currentProduct.id}`
        : `http://localhost:5000/inventory`;
      const method = isEditing ? "PUT" : "POST";

      // Log URL, method, and body before making the request
      console.log("Request Details:", {
        url,
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentProduct),
      });

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentProduct),
      });

      console.log("Response Status:", response.status);

      if (response.ok) {
        const updatedProduct = await response.json();
        console.log("Server Response:", updatedProduct);

        if (isEditing) {
          setProducts((prev) =>
            prev.map((product) =>
              product.id === currentProduct.id ? updatedProduct : product
            )
          );
        } else {
          setProducts((prev) => [...prev, updatedProduct]);
        }
        setIsEditing(false);
        setCurrentProduct({
          id: "",
          name: "",
          units: "",
          purchase: "",
          salesPrice: "",
          hsnCode: "",
        });
      } else {
        const errorMessage = await response.text();
        console.error("Error Response Text:", errorMessage);
        alert("Error saving product.");
      }
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  const addProduct = async () => {
    try {
      const response = await axios.post("http://localhost:5000/inventoryadd", {
        id,
        name,
        units,
        salesprice,
        purchaseprice,
        hsncode,
      });
    } catch (err) {
      console.error("Error logging in:", err);
    }
  };

  // Handle search input
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Handle edit click, load the product into the form for editing
  const handleEditClick = (product) => {
    setIsEditing(true);
    setCurrentProduct({ ...product });
  };

  // Handle delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/inventory/${id}`);
      setProducts((prev) => prev.filter((product) => product.id !== id)); // Remove from the local state
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  // Filtered products based on search query
  // const filteredProducts = products.filter((product) =>
  //   product.name.toLowerCase().includes(searchQuery.toLowerCase())
  // );

  return (
    <div className="product-container">
      {/* Product Form */}
      <div className="add-product">
        <h2>{isEditing ? "Edit Product" : "Add Product"}</h2>
        <form>
          <div className="bot">
            <input
              type="text"
              placeholder="Product ID"
              name="id"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
              disabled={isEditing}
            />
            <input
              type="text"
              placeholder="Product Title"
              name="name"
              value={name}
              onChange={(e) => setname(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Units"
              name="units"
              value={units}
              // onChange={handleInputChange}
              onChange={(e) => setunits(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Purchase Price"
              // name="purchase"
              value={purchaseprice}
              onChange={(e) => setpurchaseprice(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Sales Price"
              name="salesPrice"
              value={salesprice}
              onChange={(e) => setsalesprice(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="HSN Code"
              name="hsnCode"
              value={hsncode}
              onChange={(e) => sethsncode(e.target.value)}
              required
            />
          </div>
          <div className="button-group">
            <button
              type="submit"
              className="primary-button"
              onClick={() => addProduct}
            >
              {isEditing ? "Save" : "Add Product"}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setCurrentProduct({
                    id: "",
                    name: "",
                    units: "",
                    purchase: "",
                    salesPrice: "",
                    hsnCode: "",
                  });
                }}
                className="secondary-button"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Product List */}
      <div className="product-list">
        <h2>Product List</h2>
        <div className="search-container">
          <input
            type="text"
            className="search-box"
            placeholder="Search Products..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <i className="search-icon fa fa-search"></i>
        </div>

        <div className="product-table">
          <table>
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Product Name</th>
                <th>Units</th>
                <th>Purchase</th>
                <th>Sales Price</th>
                <th>HSN Code</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            {/* <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.units}</td>
                  <td>{product.purchase}</td>
                  <td>{product.salesPrice}</td>
                  <td>{product.hsnCode}</td>
                  <td>
                    <button
                      onClick={() => handleEditClick(product)}
                      className="edit-button"
                    >
                      Edit
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    style={{ textAlign: "center", color: "gray" }}
                  >
                    No products found.
                  </td>
                </tr>
              )}
            </tbody> */}
          </table>
        </div>
      </div>
    </div>
  );
}

export default Product;
