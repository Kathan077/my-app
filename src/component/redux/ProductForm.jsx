// components/ProductForm.js
import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setProducts } from "./Action";

function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    img: "",
  });

  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Add new product
      await axios.post("http://localhost:3000/movies", formData);

      // Fetch updated products
      const res = await axios.get("http://localhost:3000/movies");
      dispatch(setProducts(res.data));

      // Reset form
      setFormData({ name: "", price: "", category: "", img: "" });
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div className="card shadow-sm p-4 mb-4 bg-light">
      <h5 className="card-title mb-3">Add New Product</h5>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="img"
              placeholder="Image URL"
              value={formData.img}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-1 d-grid">
            <button type="submit" className="btn btn-primary">
              Add
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
