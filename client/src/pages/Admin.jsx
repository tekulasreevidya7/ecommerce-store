import { useEffect, useState } from "react";
import productService from "../services/productService";
import Loader from "../components/Loader";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  image: "",
  category: "",
  stock: "",
};

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts();
      setProducts(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSuccessMsg("");

    if (
      !formData.name ||
      !formData.description ||
      !formData.price ||
      !formData.image ||
      !formData.category
    ) {
      setFormError("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    try {
      await productService.createProduct({
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock) || 0,
      });
      setFormData(emptyForm);
      setSuccessMsg("Product added successfully!");
      fetchProducts();
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      setFormError(err.response?.data?.message || "Failed to add product");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    setDeletingId(id);
    try {
      await productService.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl text-ink mb-2">Admin Dashboard</h1>
      <p className="text-ink/60 text-sm mb-10">Add new products or remove existing ones.</p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Add product form */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-sand rounded-sm p-6 sticky top-24">
            <h2 className="font-display text-xl text-ink mb-4">Add New Product</h2>

            {formError && (
              <div className="mb-4 text-sm bg-rust-50 text-rust-700 border border-rust-100 rounded-sm px-3 py-2">
                {formError}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 text-sm bg-moss/10 text-moss border border-moss/30 rounded-sm px-3 py-2">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Product name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
              />
              <textarea
                name="description"
                placeholder="Description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm resize-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  name="price"
                  placeholder="Price (₹)"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
                />
                <input
                  type="number"
                  name="stock"
                  placeholder="Stock qty"
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
                />
              </div>
              <input
                type="text"
                name="category"
                placeholder="Category (e.g. Electronics)"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
              />
              <input
                type="url"
                name="image"
                placeholder="Image URL"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
              />

              {formData.image && (
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-full h-32 object-cover rounded-sm bg-sand"
                  onError={(e) => (e.target.style.display = "none")}
                />
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-ink text-paper rounded-sm font-medium hover:bg-rust-600 transition-colors disabled:opacity-50"
              >
                {submitting ? "Adding…" : "Add Product"}
              </button>
            </form>
          </div>
        </div>

        {/* Product list */}
        <div className="lg:col-span-3">
          <h2 className="font-display text-xl text-ink mb-4">
            All Products ({products.length})
          </h2>

          {loading ? (
            <Loader label="Loading products" />
          ) : error ? (
            <p className="text-rust-700 bg-rust-50 px-4 py-3 rounded-sm text-sm">{error}</p>
          ) : products.length === 0 ? (
            <p className="text-ink/50">No products yet. Add your first one!</p>
          ) : (
            <div className="space-y-3">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="flex items-center gap-4 bg-white border border-sand rounded-sm p-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-14 rounded-sm object-cover bg-sand flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{product.name}</p>
                    <p className="text-xs text-ink/50">
                      {product.category} · ₹{product.price} · Stock: {product.stock}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(product._id)}
                    disabled={deletingId === product._id}
                    className="text-sm font-medium px-3 py-1.5 border border-rust-200 text-rust-700 rounded-sm hover:bg-rust-50 transition-colors disabled:opacity-50 flex-shrink-0"
                  >
                    {deletingId === product._id ? "Deleting…" : "Delete"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
