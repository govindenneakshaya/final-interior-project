"use client";

import { motion } from "framer-motion";

export default function FilterButtons({ categories, activeFilter, setActiveFilter }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-16">
      <button
        onClick={() => setActiveFilter("All")}
        className={`px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all ${
          activeFilter === "All"
            ? "bg-charcoal text-white shadow-md"
            : "bg-white text-charcoal border border-charcoal/10 hover:border-gold hover:text-gold"
        }`}
      >
        All
      </button>
      
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveFilter(category)}
          className={`px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all ${
            activeFilter === category
              ? "bg-charcoal text-white shadow-md relative"
              : "bg-white text-charcoal border border-charcoal/10 hover:border-gold hover:text-gold"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
