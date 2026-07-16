import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import productService from "../services/productService";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getProductById(id);
        setProduct(data);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Product not found");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: `/products/${id}` } });
      return;
    }
    setAdding(true);
    const result = await addToCart(product._id, quantity);
    setAdding(false);
    setMessage(result.success ? "Added to cart!" : result.message);
    setTimeout(() => setMessage(""), 2500);
  };

  if (loading) return <Loader label="Loading product" />;

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-rust-700 mb-4">{error}</p>
        <Link to="/" className="text-rust-600 font-medium hover:underline">
          ← Back to products
        </Link>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="text-sm text-ink/50 hover:text-rust-600 transition-colors">
        ← Back to products
      </Link>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-sand rounded-sm overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-widest text-rust-600 font-semibold">
            {product.category}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl text-ink mt-2">
            {product.name}
          </h1>
          <p className="font-display text-2xl text-ink mt-4">₹{product.price}</p>

          <p className="text-ink/60 mt-5 leading-relaxed">{product.description}</p>

          <div className="mt-4">
            {product.stock > 0 ? (
              <span className="text-sm text-moss">In stock ({product.stock} available)</span>
            ) : (
              <span className="text-sm text-rust-700">Out of stock</span>
            )}
          </div>

          {message && (
            <div className="mt-4 text-sm bg-moss/10 text-moss border border-moss/30 rounded-sm px-4 py-2">
              {message}
            </div>
          )}

          {product.stock > 0 && (
            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center border border-sand rounded-sm">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-ink/60 hover:text-ink"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-4 text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="px-3 py-2 text-ink/60 hover:text-ink"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="flex-1 py-3 bg-ink text-paper rounded-sm font-medium hover:bg-rust-600 transition-colors disabled:opacity-50"
              >
                {adding ? "Adding…" : "Add to Cart"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
