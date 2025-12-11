import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 p-6">
      <div className="max-w-6xl mx-auto px-6 md:px-16">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">

          <div>
            <h1 className="text-2xl font-bold text-white mb-3">Famita</h1>
            <p className="text-gray-400">
              Your one-stop shop for premium collections and exclusive offers.  
              Quality products, trusted service.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">Quick Links</h2>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-blue-500 transition">Home</a></li>
              <li><a href="/shop" className="hover:text-blue-500 transition">Shop</a></li>
              <li><a href="/blog" className="hover:text-blue-500 transition">Blog</a></li>
              <li><a href="/about" className="hover:text-blue-500 transition">About</a></li>
              <li><a href="/contact" className="hover:text-blue-500 transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">Support</h2>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-500 transition">FAQs</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Shipping</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Returns</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">Contact Us</h2>
            <p className="text-gray-400 mb-2">📍 123 Fashion Street, NYC, Gujrat</p>
            <p className="text-gray-400 mb-2">📞 0123456789</p>
            <p className="text-gray-400 mb-2">📧 xyz@example.com</p>

            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-blue-500 transition">Facebook</a>
              <a href="#" className="hover:text-blue-500 transition">Twitter</a>
              <a href="#" className="hover:text-blue-500 transition">Instagram</a>
              <a href="#" className="hover:text-blue-500 transition">LinkedIn</a>
            </div>
          </div>

        </div>

        <div className="text-center py-6 text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} ShopMate. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
