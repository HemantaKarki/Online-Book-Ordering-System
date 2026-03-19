import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-blue-400 text-white py-8 mt-10">
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-6">

        {/* Left: Logo / Name */}
        <div>
          <h2 className="text-2xl font-bold mb-2">📚 BookStore</h2>
          <p className="text-sm text-gray-300">
            Your trusted platform to order books online in Nepal.
          </p>
        </div>

        {/* Middle: Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
            <li><Link to="/orders" className="hover:underline">My Orders</Link></li>
          </ul>
        </div>

        {/* Right: Contact Info */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Contact</h3>
          <p className="text-sm">📧 Annu@bookstore.com</p>
          <p className="text-sm">📞 +977-9846204674</p>
          <p className="text-sm">📍 Lalitpur, Nepal</p>
        </div>
      </div>

      <div className="text-center text-sm text-gray-300 mt-8 border-t border-blue-600 pt-4">
        © {new Date().getFullYear()} BookStore Nepal. All rights reserved.
      </div>
    </footer>
  );
}
