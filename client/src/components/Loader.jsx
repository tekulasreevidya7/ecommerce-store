const Loader = ({ label = "Loading" }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-sand"></div>
        <div className="absolute inset-0 rounded-full border-2 border-rust-500 border-t-transparent animate-spin"></div>
      </div>
      <p className="text-sm tracking-wide text-ink/50">{label}…</p>
    </div>
  );
};

export default Loader;
