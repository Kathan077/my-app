import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setProducts } from "./Action";

function Product() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    img: "",
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch products
  const fetchData = async () => {
    const res = await axios.get("http://localhost:3000/movies");
    dispatch(setProducts(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`http://localhost:3000/movies/${editId}`, formData);
      setEditId(null);
    } else {
      await axios.post("http://localhost:3000/movies", formData);
    }
    fetchData();
    setFormData({ name: "", price: "", category: "", img: "" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await axios.delete(`http://localhost:3000/movies/${id}`);
      fetchData();
    }
  };

  const filteredProducts = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "price-asc") return Number(a.price) - Number(b.price);
      if (sort === "price-desc") return Number(b.price) - Number(a.price);
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      if (sort === "name-desc") return b.name.localeCompare(a.name);
      return 0;
    });

  return (
    <div className="container my-5">
      <h1 className="text-center mb-5 fw-bold">Movie Management</h1>

      {/* Search & Sort */}
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control shadow-sm"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-6 mb-2">
          <select
            className="form-select shadow-sm"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort Products</option>
            <option value="price-asc">Price Low → High</option>
            <option value="price-desc">Price High → Low</option>
            <option value="name-asc">Name A → Z</option>
            <option value="name-desc">Name Z → A</option>
          </select>
        </div>
      </div>

      {/* Product Form */}
      <form onSubmit={handleAddOrUpdate} className="mb-5 p-4 shadow rounded bg-light">
        <div className="row g-3 align-items-center">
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
            />
          </div>
          <div className="col-md-1 d-grid">
            <button type="submit" className="btn btn-primary">
              {editId ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </form>

      {/* Product Cards */}
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {filteredProducts.map((p) => (
          <div className="col" key={p.id}>
            <div className="card h-100 shadow-sm">
              {p.img && (
                <img
                  src={p.img}
                  className="card-img-top"
                  alt={p.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{p.name}</h5>
                <p className="card-text mb-3">
                  <span className="text-primary fw-semibold">${p.price}</span>
                  <br />
                  <small className="text-muted">{p.category || "N/A"}</small>
                </p>
                <div className="mt-auto d-flex justify-content-between">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setFormData({
                        name: p.name,
                        price: p.price,
                        category: p.category || "",
                        img: p.img || "",
                      });
                      setEditId(p.id);
                    }}
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
