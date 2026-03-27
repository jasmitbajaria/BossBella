import { Link, NavLink } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const totalItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  const linkClass = ({ isActive }) =>
    `text-sm tracking-widest uppercase transition-colors duration-200 ${
      isActive ? "text-black font-semibold" : "text-gray-500 hover:text-black"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="font-heading text-2xl tracking-tight text-black select-none">
          Boss<span className="text-[#C49A6C]">Bella</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <NavLink to="/shirts" className={linkClass}>Shirts</NavLink>
          <NavLink to="/pants" className={linkClass}>Pants</NavLink>
          <NavLink to="/combos" className={linkClass}>Combos</NavLink>
        </div>

        {/* Cart */}
        <Link to="/cart" className="relative flex items-center gap-1.5 text-sm font-medium text-black hover:text-[#C49A6C] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#C49A6C] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
              {totalItems}
            </span>
          )}
          <span className="hidden md:inline">Cart</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
