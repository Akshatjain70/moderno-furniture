"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Hero({ scrollY }) {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    setOffsetY(scrollY * 0.5);
  }, [scrollY]);

  return (
    <>
      {/* 🌟 HERO SECTION */}
      <section className="relative w-full pt-32 pb-20 md:pt-40 md:pb-40 overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* LEFT TEXT */}
            <motion.div
              className="order-2 md:order-1"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                duration: 1.2,
                ease: [0.25, 1, 0.5, 1],
                type: "spring",
                stiffness: 70,
              }}
            >
              <div className="text-sm tracking-widest text-neutral-500 mb-4">
                2025
              </div>

              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-gray-900 leading-tight">
                MODE <br /> RNO
              </h1>

              <h2 className="text-4xl font-bold tracking-[0.5em] uppercase text-gray-700 mb-8">
                FURNITURE
              </h2>

              <motion.button
                className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white hover:bg-gray-800 transition-colors tracking-wider text-sm font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                EXPLORE <ChevronRight size={18} />
              </motion.button>
            </motion.div>

            {/* RIGHT IMAGE (Round + Animated + Glow) */}
            <motion.div
              className="order-1 md:order-2 relative h-96 md:h-full flex justify-center items-center"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                duration: 1.4,
                ease: [0.25, 1, 0.5, 1],
                type: "spring",
                stiffness: 60,
                delay: 0.2,
              }}
            >
              <div
                className="relative w-[28rem] h-[28rem] z-10 rounded-full overflow-hidden flex items-center justify-center"
                style={{ transform: `translateY(${offsetY * 0.3}px)` }}
              >
                {/* Glow background */}
                <motion.div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(187,247,208,0.3),_transparent_75%)] rounded-full blur-2xl scale-110"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                />

                {/* Perfectly round image */}
                <motion.img
                  src="/download.jpeg"
                  alt="Modern Furniture Chair"
                  className="w-full h-full object-cover rounded-full scale-95 hover:scale-100 transition-transform duration-700 ease-out shadow-2xl"
                  initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0.5,
                    duration: 1.2,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Background glowing orbs */}
        <div className="absolute top-40 left-0 w-72 h-72 bg-green-200/20 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-100/30 rounded-full blur-3xl -z-10" />
      </section>

      {/* 🌿 ABOUT SECTION */}
      <section className="relative w-full py-24 md:py-40 overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

            {/* LEFT IMAGE (Round + Glow + Parallax) */}
            <motion.div
              className="relative flex justify-center items-center"
              style={{
                transform: `translateY(${offsetY * 0.4}px)`,
                transition: "transform 0.3s ease-out",
              }}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div className="relative w-[25rem] h-[25rem] md:w-[30rem] md:h-[30rem] z-10 rounded-full overflow-hidden flex items-center justify-center">
                <motion.div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(187,247,208,0.3),_transparent_75%)] rounded-full blur-2xl scale-110"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                />
                <motion.img
                  src="/explore-stunning-collection-unique-modern-chair-designs-blend-functionality-artistic-flair-elevate-your-space-288578786.webp"
                  alt="Modern Chair"
                  className="w-full h-full object-cover rounded-full scale-95 hover:scale-100 transition-transform duration-700 ease-out shadow-2xl"
                  initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, duration: 1.2 }}
                />
              </div>
            </motion.div>

            {/* RIGHT TEXT */}
            <motion.div
              className="text-gray-800 leading-relaxed"
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="/download (3).jpeg"
                  alt="CEO"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-sm font-semibold tracking-widest text-gray-600">
                    THOMAS SHULZ
                  </h3>
                  <p className="text-xs text-gray-500">CEO</p>
                </div>
              </div>

              <p className="text-2xl md:text-3xl font-medium mb-6">
                We believe in creating timeless pieces that blend beauty and
                functionality, enriching your living spaces. Discover the
                essence of elegance and comfort as we redefine the art of home
                design. Explore our collection today!
              </p>
            </motion.div>
          </div>
        </div>

        {/* Background shadows */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-green-100/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-green-200/20 rounded-full blur-3xl -z-10" />
      </section>
    </>
  );
}




