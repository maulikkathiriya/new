import React, { useContext } from "react";
import { FaRegUser, FaSearch, FaShoppingCart } from "react-icons/fa";
import { FcLike } from "react-icons/fc";
import { Link } from "react-router-dom";
import { CartContext } from "./CartProvider";

function Navbar() {
  const { cart = [] } = useContext(CartContext) || {};

  return (
    <div className="w-full shadow-md fixed bg-white z-20 top-0">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-5">
        <h1 className="text-2xl font-bold tracking-wide text-gray-900 cursor-pointer">
          Famita<span>.</span>
        </h1>

        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>

        <div className="flex items-center space-x-6 text-xl text-gray-600">
          {/* User Icon */}
          <FaRegUser
            className="cursor-pointer hover:text-blue-600 hover:scale-110 transition-transform duration-300"
            onClick={() => alert("User icon clicked!")}
          />

          {/* Search Icon */}
          <FaSearch
            className="cursor-pointer hover:text-blue-600 hover:scale-110 transition-transform duration-300"
            onClick={() => alert("Search icon clicked!")}
          />

          {/* Like / Favorite Icon */}
          <FcLike
            className="cursor-pointer hover:scale-110 transition-transform duration-300"
            onClick={() => alert("Like icon clicked!")}
          />

          {/* Shopping Cart Icon */}
          <div className="relative cursor-pointer">
            <FaShoppingCart
              className="text-2xl hover:scale-110 transition-transform duration-300"
              onClick={() => alert("cart icon")}
            />
            {/* Cart item count badge */}
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
