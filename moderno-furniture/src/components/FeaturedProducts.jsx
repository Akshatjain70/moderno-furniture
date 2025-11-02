"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Leafus Suspension Lamp",
    category: "Lighting",
    price: "$1,299",
    image: "/download.png",
    color: "Sage Green",
  },
  {
    id: 2,
    name: "Cher Suspension Lamp",
    category: "Seating",
    price: "$899",
    image: "/download (1).jpeg",
    color: "Natural",
  },
  {
    id: 3,
    name: "Niagara Small Side Table Oak",
    category: "Tables",
    price: "$599",
    image: "/download (1).png",
    color: "White Marble",
  },
  {
    id: 4,
    name: "Fifih Side Tables Set",
    category:"sideTable",
    price: "$799",
    image: "/168910.webp",
    color: "Oak",
  },
];

export default function FeaturedProducts() {
  const [wishlist, setWishlist] = useState({});

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="py-20 md:py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            NEW FURNITURE COLLECTION
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative mb-4 overflow-hidden rounded-lg bg-neutral-200 aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
                >
                  <Heart
                    size={20}
                    className={
                      wishlist[product.id]
                        ? "fill-green-500 stroke-green-500"
                        : "stroke-foreground"
                    }
                  />
                </button>
              </div>

              <div>
                <p className="text-sm text-neutral-500 tracking-widest mb-2">
                  {product.category}
                </p>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-neutral-600 mb-3">{product.color}</p>
                <p className="text-xl font-bold text-foreground">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors tracking-wider text-sm font-medium">
            VIEW ALL COLLECTION
          </button>
        </div>
      </div>
    </section>
  );
}
