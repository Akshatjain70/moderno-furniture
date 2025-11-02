"use client"

export default function HomeHero() {
  return (
    <section className="relative w-full h-[90vh] bg-gray-200 overflow-hidden">
    
      <img
        src="\moderno-1425172365.jpg"  
        alt="Modern Furniture"
        className="absolute inset-0 w-full h-full object-cover"
      />

      
      <div className="absolute inset-0 bg-black/40" />

    
      <div className="relative z-10 flex flex-col justify-center items-start h-full px-10 md:px-20 text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
          Modern Furniture for Your Home
        </h1>
        <p className="text-lg md:text-2xl max-w-xl mb-8 text-gray-200">
          Discover elegant and timeless designs crafted for modern living.
        </p>
        <button className="bg-white text-black px-6 py-3 rounded-full text-lg font-semibold hover:bg-gray-300 transition-all">
          Shop Now
        </button>
      </div>
    </section>
  )
}

