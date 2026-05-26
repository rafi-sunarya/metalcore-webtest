import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        {/* LOGO */}
        <div>
          <h1 className="text-2xl font-bold tracking-widest text-white">
            METAL<span className="text-orange-500">CORE</span>
          </h1>
        </div>

        {/* MENU */}
        <div className="hidden items-center gap-8 text-sm font-medium text-gray-300 md:flex">
          <Link to="/" className="hover:text-orange-400 transition">
            Home
          </Link>

          <Link to="/products" className="hover:text-orange-400 transition">
            Products
          </Link>

          <Link to="/applications" className="hover:text-orange-400 transition">
            Applications
          </Link>

          <Link to="/" className="hover:text-orange-400 transition">
            Projects
          </Link>

          <Link to="/" className="hover:text-orange-400 transition">
            Downloads
          </Link>

          <Link to="/" className="hover:text-orange-400 transition">
            About Us
          </Link>

          <Link to="/" className="hover:text-orange-400 transition">
            Contact
          </Link>
        </div>

        {/* CTA */}
        <button className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
          Request Quote
        </button>
      </div>
    </nav>
  );
}
