import { Link } from "react-router-dom";

const ProductCard = ({ product, onAddToCart, adding }) => {
  return (
    <div className="group flex flex-col bg-white border border-sand rounded-sm overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <Link to={`/products/${product._id}`} className="block overflow-hidden bg-sand aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-col flex-1 p-4 gap-2">
        <span className="text-[11px] uppercase tracking-widest text-rust-600 font-semibold">
          {product.category}
        </span>

        <Link to={`/products/${product._id}`}>
          <h3 className="font-display text-lg leading-snug text-ink hover:text-rust-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-ink/60 line-clamp-2">{product.description}</p>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="font-display text-xl text-ink">₹{product.price}</span>

          {product.stock === 0 ? (
            <span className="text-xs text-rust-700 bg-rust-50 px-2 py-1 rounded-sm">
              Out of stock
            </span>
          ) : (
            <button
              onClick={() => onAddToCart && onAddToCart(product)}
              disabled={adding}
              className="text-sm font-medium px-3 py-1.5 bg-ink text-paper rounded-sm hover:bg-rust-600 transition-colors disabled:opacity-50"
            >
              {adding ? "Adding…" : "Add to cart"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
