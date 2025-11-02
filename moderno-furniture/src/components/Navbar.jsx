"use client"

import { useState } from "react"
import { Menu, X, Search, Heart, ShoppingBag, User } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = ["HOME", "SHOP", "BLOG", "PAGES", "MEGA", "CONTACT"]

  return (
    <nav className="fixed w-full top-0 z-50 bg-gray-700 text-white border-b border-gray-700">
      
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-wrap justify-between items-center py-2 border-b border-gray-700 text-sm">
          <div className="flex flex-col sm:flex-row sm:space-x-6">
            <span>+712-339-9294</span>
            <span>info@moderno-demo.com</span>
          </div>
          <div className="hidden sm:block text-gray-300">
            283 N. Glenwood Street, Levittown, NY | Mon-Fri: 10:00 - 18:00
          </div>
        </div>

        
        <div className="flex justify-between items-center h-16">
        
          <h1 className="text-2xl font-bold tracking-widest text-white">Moderno</h1>

        
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm tracking-wider hover:text-gray-400 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          
          <div className="flex items-center space-x-5">
            <button className="text-gray-400 transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className="text-gray-400 transition-colors">
              <Heart size={20} strokeWidth={1.5} />
            </button>
            <button className="text-gray-400 transition-colors">
              <ShoppingBag size={20} strokeWidth={1.5} />
            </button>
            <button className="text-gray-400 transition-colors hidden sm:block">
              <User size={20} strokeWidth={1.5} />
            </button>

        
            <button
              className="md:hidden hover:text-gray-400"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        
        {isOpen && (
          <div className="md:hidden bg-gray-800 rounded-lg mt-2 py-3 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="block px-4 py-2 text-sm tracking-wider hover:text-gray-400 transition-colors"
              >
                {link}
              </a>
            ))}
            <p className="px-4 text-xs text-gray-400 pt-2 border-t border-gray-700">
              283 N. Glenwood Street, Levittown, NY <br />
              Mon-Fri: 10:00 - 18:00
            </p>
          </div>
        )}
      </div>
    </nav>
  )
}
