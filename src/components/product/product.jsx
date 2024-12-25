import React, { useState, useEffect } from "react";
import "./product.css";
import axios from "axios";

function Product() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState({
    id: "",
    name: "",
    units: "",
    purchase: "",
    salesPrice: "",
    hsnCode: "",
  });

  const [id, setId] = useState("");
  const [name, setname] = useState("");
  const [units, setunits] = useState("");
  const [salesprice, setsalesprice] = useState("");
  const [purchaseprice, setpurchaseprice] = useState("");
  const [hsncode, sethsncode] = useState("");

  // Fetch products when the component mounts
  // useEffect(() => {
  //   const fetchProducts = async () => {
  //     try {
  //       const response = await axios.get("http://localhost:5000/inventory");
  //       setProducts(response.data);
  //     } catch (err) {
  //       console.error("Error fetching products:", err);
  //     }
  //   };
  //   fetchProducts();
  // }, []);

  // Handle input changes for product fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentProduct((prev) => ({ ...prev, [name]: value }));
  };

  const addProduct = async (e) => {
    // e.preventDefault(); // Prevent the default form submission behavior
    try {
      const response = await axios.post("http://localhost:5000/inventoryadd", {
        id,
        name,
        units,
        salesprice,
        purchaseprice,
        hsncode,
      });
      console.log("Product added successfully:", response.data);
      setId("");
      setname("");
      setunits("");
      setsalesprice("");
      setpurchaseprice("");
      sethsncode("");
    } catch (err) {
      console.error("Error adding product:", err.message);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query); // Update the search query state
    if (query.trim() === "") {
      setFilteredProducts(products); // If search is empty, show all products
    } else {
      const filtered = products.filter(
        (product) =>
          product.productname.toLowerCase().includes(query.toLowerCase()) // Case-insensitive match
      );
      setFilteredProducts(filtered);
    }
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

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/products");
      console.log(response.data);
      setProducts(response.data);
      setFilteredProducts(response.data); 
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // Fetch products when the component mounts
  useEffect(() => {
    fetchProducts();
  }, []);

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
              placeholder="GST"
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
              onClick={(e) => addProduct(e)}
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
            style={{width:'30%'}}
            className="search-box"
            placeholder="Search Products..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)} // Call handleSearch on input change
          />
          
        </div>

        <div className="product-table">
          <table border="1">
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Product Name</th>
                <th>Units</th>
                <th>GST</th>
                <th>Purchase Price</th>
                
                <th>Sales Price</th>
              </tr>
            </thead>
            <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.productid}>
              <td>{product.productid}</td>
              <td>{product.productname}</td>
              <td>{product.units}</td>
             
              <td>{product.hsncode}%</td>
              <td>{product.purchase}</td>
              <td>{product.saleprice}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {filteredProducts.length === 0 && <p>No products found</p>}
        </div>
      </div>
    </div>
  );
}

export default Product;
