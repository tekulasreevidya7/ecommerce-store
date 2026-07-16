import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="max-w-xl mx-auto px-4 py-28 text-center">
      <p className="font-display text-7xl text-sand mb-2">404</p>
      <h1 className="font-display text-2xl text-ink mb-3">Page not found</h1>
      <p className="text-ink/60 mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-block px-5 py-2.5 bg-ink text-paper rounded-sm font-medium hover:bg-rust-600 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
};

export default NotFound;
