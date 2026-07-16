import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import orderService from "../services/orderService";
import Loader from "../components/Loader";

const statusColors = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Processing: "bg-blue-50 text-blue-700 border-blue-200",
  Shipped: "bg-purple-50 text-purple-700 border-purple-200",
  Delivered: "bg-moss/10 text-moss border-moss/30",
  Cancelled: "bg-rust-50 text-rust-700 border-rust-100",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await orderService.getMyOrders();
        setOrders(data);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader label="Loading orders" />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl text-ink mb-2">My Orders</h1>
      <p className="text-ink/60 text-sm mb-8">Track and review your past purchases.</p>

      {location.state?.justOrdered && (
        <div className="mb-6 text-sm bg-moss/10 text-moss border border-moss/30 rounded-sm px-4 py-2">
          Your order has been placed successfully!
        </div>
      )}

      {error && (
        <p className="text-rust-700 bg-rust-50 px-4 py-3 rounded-sm text-sm mb-6">{error}</p>
      )}

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-ink/50 mb-4">You haven't placed any orders yet.</p>
          <Link
            to="/"
            className="inline-block px-5 py-2.5 bg-ink text-paper rounded-sm font-medium hover:bg-rust-600 transition-colors"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div key={order._id} className="bg-white border border-sand rounded-sm p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-sand">
                <div>
                  <p className="text-xs text-ink/40 uppercase tracking-wide">Order ID</p>
                  <p className="text-sm font-mono text-ink/70">{order._id}</p>
                </div>
                <div>
                  <p className="text-xs text-ink/40 uppercase tracking-wide">Placed on</p>
                  <p className="text-sm text-ink/70">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span
                  className={`text-xs font-medium px-3 py-1.5 rounded-full border ${
                    statusColors[order.status] || "bg-sand text-ink/60 border-sand"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="space-y-3">
                {order.orderItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-sm object-cover bg-sand"
                    />
                    <div className="flex-1">
                      <p className="text-sm text-ink">{item.name}</p>
                      <p className="text-xs text-ink/50">
                        Qty: {item.quantity} × ₹{item.price}
                      </p>
                    </div>
                    <span className="text-sm text-ink/70">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-sand">
                <span className="text-sm text-ink/60">
                  {order.shippingAddress.city}, {order.shippingAddress.country}
                </span>
                <span className="font-display text-lg text-ink">
                  Total: ₹{order.totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
