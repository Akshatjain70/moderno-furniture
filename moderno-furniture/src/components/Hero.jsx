"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 🌟 HERO SECTION */}
      <section className="relative w-full min-h-screen flex flex-col justify-center bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 lg:px-16 gap-12 md:gap-20">

          {/* LEFT TEXT */}
          <motion.div
            className="w-full md:w-1/2"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: 1.2,
              ease: [0.25, 1, 0.5, 1],
              type: "spring",
              stiffness: 70,
            }}
          >
            <div className="text-sm tracking-[0.4em] text-neutral-500 mb-6 uppercase">
              2025 Collection
            </div>

            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-4 text-gray-900 leading-tight">
              MODE <br /> RNO
            </h1>

            <h2 className="text-4xl md:text-6xl font-bold tracking-[0.6em] uppercase text-gray-700 mb-10">
              FURNITURE
            </h2>

            <motion.button
              className="inline-flex items-center gap-3 px-10 py-4 bg-gray-900 text-white hover:bg-gray-800 transition-all tracking-wider text-base font-semibold rounded-full shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              EXPLORE <ChevronRight size={20} />
            </motion.button>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            className="w-full md:w-1/2 relative flex justify-center items-center"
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
              className="relative w-[23rem] h-[23rem] md:w-[30rem] md:h-[30rem] rounded-full overflow-hidden shadow-2xl"
              style={{ transform: `translateY(${scrollY * 0.15}px)` }}
            >
              <motion.img
                src="/moderno-1430448356.webp"
                alt="Modern Furniture Chair"
                className="w-full h-full object-cover object-center rounded-full scale-100 hover:scale-105 transition-transform duration-700 ease-out"
                initial={{ opacity: 0, scale: 0.8, rotate: 8 }}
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

        {/* Background Glow */}
        <div className="absolute top-40 left-0 w-96 h-96 bg-green-200/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-green-100/30 rounded-full blur-3xl -z-10" />
      </section>

      {/* 🌿 ABOUT SECTION */}
      <section className="relative w-full py-24 md:py-40 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center px-6 sm:px-10 lg:px-16">

          {/* LEFT IMAGE */}
          <motion.div
            className="relative flex justify-center items-center"
            style={{
              transform: `translateY(${scrollY * 0.2}px)`,
              transition: "transform 0.3s ease-out",
            }}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <div className="relative w-[25rem] h-[25rem] md:w-[30rem] md:h-[30rem] z-10 rounded-full overflow-hidden flex items-center justify-center shadow-2xl">
              <motion.img
                src="/explore-stunning-collection-unique-modern-chair-designs-blend-functionality-artistic-flair-elevate-your-space-288578786.webp"
                alt="Modern Chair"
                className="w-full h-full object-cover object-center rounded-full scale-100 hover:scale-105 transition-transform duration-700 ease-out"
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

        {/* Background Glow */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-green-100/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-green-200/20 rounded-full blur-3xl -z-10" />
      </section>
    </>
  );
}


