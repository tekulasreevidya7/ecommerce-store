const Footer = () => {
  return (
    <footer className="mt-24 border-t border-sand bg-sand/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h4 className="font-display text-xl text-ink mb-2">
            Shop<span className="text-rust-600">front</span>
          </h4>
          <p className="text-sm text-ink/60 max-w-xs">
            Thoughtfully chosen goods, delivered with care. Built as a full-stack
            MERN demo project.
          </p>
        </div>

        <div>
          <h5 className="text-xs uppercase tracking-widest text-ink/40 font-semibold mb-3">
            Shop
          </h5>
          <ul className="space-y-2 text-sm text-ink/60">
            <li>Home</li>
            <li>Cart</li>
            <li>My Orders</li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs uppercase tracking-widest text-ink/40 font-semibold mb-3">
            About
          </h5>
          <ul className="space-y-2 text-sm text-ink/60">
            <li>React + Vite</li>
            <li>Node + Express</li>
            <li>MongoDB Atlas</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sand py-5 text-center text-xs text-ink/40">
        © {new Date().getFullYear()} Shopfront. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
