import { useEffect, useState, useMemo } from "react";
import productService from "../services/productService";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [addingId, setAddingId] = useState(null);
  const [toast, setToast] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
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
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const handleAddToCart = async (product) => {
    setAddingId(product._id);
    const result = await addToCart(product._id, 1);
    setAddingId(null);
    setToast(result.success ? `Added "${product.name}" to cart` : result.message);
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Hero */}
      <section className="mb-12 grid grid-cols-1 md:grid-cols-5 gap-8 items-end border-b border-sand pb-10">
        <div className="md:col-span-3">
          <span className="text-xs uppercase tracking-[0.2em] text-rust-600 font-semibold">
            New arrivals weekly
          </span>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.05] mt-3 text-ink">
            Goods worth <em className="not-italic text-rust-600">keeping</em>.
          </h1>
          <p className="mt-4 text-ink/60 max-w-md">
            A small, considered catalog — electronics, apparel, and everyday
            essentials chosen for quality over quantity.
          </p>
        </div>
        <div className="md:col-span-2 flex md:justify-end">
          <div className="font-display text-7xl text-sand select-none">
            {String(products.length).padStart(2, "0")}
          </div>
        </div>
      </section>

      {toast && (
        <div className="mb-6 text-sm bg-moss/10 text-moss border border-moss/30 rounded-sm px-4 py-2">
          {toast}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 border border-sand rounded-sm bg-white focus:border-rust-500 outline-none text-sm"
        />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`whitespace-nowrap text-sm px-3 py-2 rounded-sm border transition-colors ${
                category === cat
                  ? "bg-ink text-paper border-ink"
                  : "border-sand text-ink/60 hover:border-ink/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      {loading ? (
        <Loader label="Loading products" />
      ) : error ? (
        <p className="text-rust-700 bg-rust-50 px-4 py-3 rounded-sm text-sm">{error}</p>
      ) : filtered.length === 0 ? (
        <p className="text-ink/50 py-16 text-center">No products match your search.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={handleAddToCart}
              adding={addingId === product._id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
