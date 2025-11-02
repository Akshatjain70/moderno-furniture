"use client";

import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";

export default function Hero({ scrollY }) {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    setOffsetY(scrollY * 0.5);
  }, [scrollY]);

  return (
    <section className="relative w-full pt-32 pb-20 md:pt-40 md:pb-40 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 md:order-1">
            
            <div className="text-sm tracking-widest text-neutral-500 mb-4">
              2025
            </div>

            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-gray-900 leading-tight">
              MODE <br /> RNO
            </h1>

            
            <h2 className="text-4xl font-bold tracking-[0.5em] uppercase text-gray-700 mb-8">
              FURNITURE
            </h2>

            
            <button className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white hover:bg-gray-800 transition-colors tracking-wider text-sm font-medium">
              EXPLORE <ChevronRight size={18} />
            </button>
          </div>


          <div className="order-1 md:order-2 relative h-96 md:h-full">
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ transform: `translateY(${offsetY * 0.3}px)` }}
            >
    
              <div className="relative top-0 right-0 transform w-[28rem] h-[28rem] z-10">
                
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(187,247,208,0.4),_transparent_75%)] rounded-full blur-2xl"></div>

                
                <img
                  src="/download.jpeg"
                  alt="Modern Furniture Chair"
                  className="relative object-contain w-full h-full rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="absolute top-40 left-0 w-72 h-72 bg-green-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-100/30 rounded-full blur-3xl -z-10" />
    </section>
  );
}
