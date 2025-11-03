"use client"
import { useState, useEffect } from "react"
import { Menu, X, Search, Heart, ShoppingBag, User } from "lucide-react"

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true)
      } else {
        setIsSticky(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`${
        isSticky ? "fixed" : "absolute"
      } w-full top-0 left-0 z-50 bg-gray-700 text-white border-b border-gray-700 transition-all duration-300`}
    >
      <div className="w-full px-8">
        <div className="flex flex-wrap justify-between items-center py-2 text-sm border-b border-gray-700">
          <div className="flex flex-col sm:flex-row sm:space-x-6">
            <span>+712-339-9294</span>
            <span>info@moderno-demo.com</span>
          </div>
          <div className="hidden sm:block text-gray-300">
            283 N. Glenwood Street, Levittown, NY | Mon-Fri: 10:00 - 18:00
          </div>
        </div>

        <div className="flex justify-between items-center h-16">
          <h1 className="text-2xl font-bold tracking-widest">Moderno</h1>

          <div className="hidden md:flex items-center space-x-8">
            {["HOME", "SHOP", "BLOG", "PAGES", "MEGA", "CONTACT"].map((link) => (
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
            <Search size={20} className="text-gray-300 hover:text-white" />
            <Heart size={20} className="text-gray-300 hover:text-white" />
            <ShoppingBag size={20} className="text-gray-300 hover:text-white" />
            <User size={20} className="hidden sm:block text-gray-300 hover:text-white" />
            <Menu size={24} className="md:hidden hover:text-gray-300" />
          </div>
        </div>
      </div>
    </nav>
  )
}

