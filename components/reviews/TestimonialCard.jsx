"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import StarRating from "@/components/reviews/StarRating";

function TestimonialCard({ testimonial, index = 0, compact = false }) {
  const delay = Math.min(index * 0.08, 0.36);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, scale: 1.01 }}
      className={`group relative overflow-hidden border border-charcoal/10 bg-white/90 backdrop-blur-sm shadow-[0_10px_38px_rgba(26,26,26,0.08)] transition-shadow hover:shadow-[0_16px_48px_rgba(26,26,26,0.14)] ${compact ? "w-[18.5rem] rounded-2xl p-6" : "w-full rounded-3xl p-7 lg:p-8"}`}
    >
      <span className="pointer-events-none absolute -right-5 -top-8 text-7xl leading-none text-gold/12">
        "
      </span>
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-lg tracking-tight text-charcoal">
          {testimonial.name}
        </h3>
        <StarRating rating={testimonial.rating} />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-charcoal/70 md:text-[0.95rem]">
        {testimonial.review}
      </p>
    </motion.article>
  );
}

export default memo(TestimonialCard);
