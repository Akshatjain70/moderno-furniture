"use client"

import { Instagram, Facebook, Twitter, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
          <div>
            <h3 className="text-2xl font-bold tracking-widest mb-6 text-white">MODERNO</h3>
            <p className="text-sm text-gray-400 mb-4">
              If you have any questions regarding your order, products or our service, please contact our
              customer service.
            </p>
            <p className="text-sm text-gray-400 mb-2">Monday - Friday: 10:00 - 6:00 PM</p>
            <p className="text-sm mb-1">Phone: <span className="text-white">+1 712-339-9294</span></p>
            <p className="text-sm mb-1">Email: <span className="text-white">info@moderno-theme.com</span></p>
            <p className="text-sm">Address: <span className="text-white">283 N. Glenwood Street, Levittown, NY</span></p>
          </div>

          
          <div>
            <h4 className="text-sm font-semibold tracking-widest mb-6 text-white">SUPPORT</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>+1 712-339-9294</li>
              <li>24/7 personal support</li>
              <li>
                We believe that every human deserves to feel beautiful and confident, and we are committed to
                providing you with the best quality and styles that will make you look and feel your best.
              </li>
            </ul>
          </div>

          
          <div>
            <h4 className="text-sm font-semibold tracking-widest mb-6 text-white">QUICK LINKS</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Shop</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          
          <div>
            <h4 className="text-sm font-semibold tracking-widest mb-6 text-white">FOLLOW US</h4>
            <p className="text-sm text-gray-400 mb-6">Connect with us on social media for latest updates and offers.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2023 Moderno Theme. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

