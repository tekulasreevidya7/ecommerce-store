import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display text-3xl text-ink mb-1">Welcome back</h1>
      <p className="text-ink/60 text-sm mb-8">Log in to continue shopping.</p>

      {error && (
        <div className="mb-5 text-sm bg-rust-50 text-rust-700 border border-rust-100 rounded-sm px-4 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1.5">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-2.5 border border-sand rounded-sm bg-white focus:border-rust-500 outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1.5">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-2.5 border border-sand rounded-sm bg-white focus:border-rust-500 outline-none text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-ink text-paper rounded-sm font-medium hover:bg-rust-600 transition-colors disabled:opacity-50"
        >
          {loading ? "Logging in…" : "Log In"}
        </button>
      </form>

      <p className="text-sm text-ink/60 mt-6 text-center">
        Don't have an account?{" "}
        <Link to="/register" className="text-rust-600 font-medium hover:underline">
          Sign up
        </Link>
      </p>

      <div className="mt-8 text-xs text-ink/40 border-t border-sand pt-5">
        Demo admin: <strong>admin@example.com</strong> / <strong>admin123</strong>{" "}
        (run <code>npm run seed</code> in the server first)
      </div>
    </div>
  );
};

export default Login;
