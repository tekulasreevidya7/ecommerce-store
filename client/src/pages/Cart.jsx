import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import orderService from "../services/orderService";
import Loader from "../components/Loader";

const Cart = () => {
  const { cartItems, loading, cartTotal, updateQuantity, removeFromCart, fetchCart } =
    useCart();
  const navigate = useNavigate();

  const [showCheckout, setShowCheckout] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  const [shippingAddress, setShippingAddress] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const handleAddressChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");
    setPlacing(true);
    try {
      await orderService.placeOrder({ shippingAddress, paymentMethod });
      await fetchCart();
      navigate("/orders", { state: { justOrdered: true } });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order");
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <Loader label="Loading cart" />;

  if (cartItems.length === 0 && !showCheckout) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-ink mb-3">Your cart is empty</h1>
        <p className="text-ink/60 mb-6">Looks like you haven't added anything yet.</p>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 bg-ink text-paper rounded-sm font-medium hover:bg-rust-600 transition-colors"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl text-ink mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.product._id}
              className="flex gap-4 bg-white border border-sand rounded-sm p-4"
            >
              <Link
                to={`/products/${item.product._id}`}
                className="h-24 w-24 flex-shrink-0 rounded-sm overflow-hidden bg-sand"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex-1 flex flex-col">
                <div className="flex justify-between gap-2">
                  <Link
                    to={`/products/${item.product._id}`}
                    className="font-display text-lg text-ink hover:text-rust-600 transition-colors"
                  >
                    {item.product.name}
                  </Link>
                  <button
                    onClick={() => removeFromCart(item.product._id)}
                    className="text-sm text-ink/40 hover:text-rust-600 transition-colors"
                  >
                    Remove
                  </button>
                </div>

                <p className="text-sm text-ink/50">₹{item.product.price} each</p>

                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center border border-sand rounded-sm">
                    <button
                      onClick={() =>
                        updateQuantity(item.product._id, Math.max(1, item.quantity - 1))
                      }
                      className="px-3 py-1 text-ink/60 hover:text-ink"
                    >
                      −
                    </button>
                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product._id, item.quantity + 1)
                      }
                      className="px-3 py-1 text-ink/60 hover:text-ink"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-display text-lg text-ink">
                    ₹{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary / Checkout */}
        <div className="bg-white border border-sand rounded-sm p-6 h-fit">
          <h2 className="font-display text-xl text-ink mb-4">Order Summary</h2>
          <div className="flex justify-between text-sm text-ink/70 mb-2">
            <span>Subtotal</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-ink/70 mb-4">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between font-display text-xl text-ink border-t border-sand pt-4 mb-6">
            <span>Total</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>

          {!showCheckout ? (
            <button
              onClick={() => setShowCheckout(true)}
              disabled={cartItems.length === 0}
              className="w-full py-3 bg-ink text-paper rounded-sm font-medium hover:bg-rust-600 transition-colors disabled:opacity-50"
            >
              Proceed to Checkout
            </button>
          ) : (
            <form onSubmit={handlePlaceOrder} className="space-y-3">
              {error && (
                <div className="text-sm bg-rust-50 text-rust-700 border border-rust-100 rounded-sm px-3 py-2">
                  {error}
                </div>
              )}

              <input
                type="text"
                name="address"
                required
                placeholder="Street address"
                value={shippingAddress.address}
                onChange={handleAddressChange}
                className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
              />
              <input
                type="text"
                name="city"
                required
                placeholder="City"
                value={shippingAddress.city}
                onChange={handleAddressChange}
                className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  name="postalCode"
                  required
                  placeholder="Postal code"
                  value={shippingAddress.postalCode}
                  onChange={handleAddressChange}
                  className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
                />
                <input
                  type="text"
                  name="country"
                  required
                  placeholder="Country"
                  value={shippingAddress.country}
                  onChange={handleAddressChange}
                  className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
                />
              </div>

              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-2 border border-sand rounded-sm bg-paper focus:border-rust-500 outline-none text-sm"
              >
                <option>Cash on Delivery</option>
                <option>Credit / Debit Card</option>
                <option>UPI</option>
              </select>

              <button
                type="submit"
                disabled={placing}
                className="w-full py-3 bg-ink text-paper rounded-sm font-medium hover:bg-rust-600 transition-colors disabled:opacity-50"
              >
                {placing ? "Placing order…" : "Place Order"}
              </button>

              <button
                type="button"
                onClick={() => setShowCheckout(false)}
                className="w-full py-2 text-sm text-ink/50 hover:text-ink"
              >
                Back to cart
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
