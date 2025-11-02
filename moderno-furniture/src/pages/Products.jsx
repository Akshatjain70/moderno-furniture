// src/components/Navbar.jsx
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaUser, FaSearch, FaHeart, FaShoppingBag } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="bg-gray-800 text-white text-sm">
      {/* Top bar */}
      <div className="flex justify-between items-center px-6 py-2 border-b border-gray-700">
        <div className="flex space-x-4 text-gray-300">
          <FaFacebookF className="hover:text-white cursor-pointer" />
          <FaInstagram className="hover:text-white cursor-pointer" />
          <FaWhatsapp className="hover:text-white cursor-pointer" />
          <FaYoutube className="hover:text-white cursor-pointer" />
        </div>
        <h1 className="text-2xl tracking-[0.3em] font-semibold">MODERNO</h1>
        <div className="flex space-x-4 text-gray-300">
          <FaUser className="hover:text-white cursor-pointer" />
          <FaSearch className="hover:text-white cursor-pointer" />
          <FaHeart className="hover:text-white cursor-pointer" />
          <FaShoppingBag className="hover:text-white cursor-pointer" />
        </div>
      </div>

      {/* Bottom navigation bar */}
      <div className="flex justify-between items-center px-8 py-3">
        <div className="flex items-center space-x-6 text-gray-300">
          <p className="font-semibold">+712-339-9294</p>
          <p className="font-semibold">INFO@MODERNO-DEMO.COM</p>
        </div>

        <nav className="flex space-x-8 font-semibold">
          <a href="#" className="hover:text-white relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-white hover:after:w-full after:transition-all">HOMES</a>
          <a href="#" className="hover:text-white">SHOP</a>
          <a href="#" className="hover:text-white">BLOG</a>
          <a href="#" className="hover:text-white">PAGES</a>
          <a href="#" className="hover:text-white">MEGA</a>
          <a href="#" className="hover:text-white">CONTACTS</a>
        </nav>

        <div className="text-right leading-tight">
          <p className="font-semibold text-sm">283 N. GLENWOOD STREET, LEVITTOWN, NY</p>
          <p className="text-xs text-gray-400">MON–FRI: 10:00 – 18:00</p>
        </div>
      </div>
    </header>
  );
}
