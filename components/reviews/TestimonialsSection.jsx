"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import TestimonialCard from "@/components/reviews/TestimonialCard";
import { TESTIMONIALS } from "@/data/testimonials";

export default function TestimonialsSection() {
  const averageRating = useMemo(() => {
    const total = TESTIMONIALS.reduce((sum, item) => sum + item.rating, 0);
    return (total / TESTIMONIALS.length).toFixed(1);
  }, []);

  const marqueeReviews = useMemo(
    () => [...TESTIMONIALS, ...TESTIMONIALS],
    []
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FEFCF8] via-white to-[#F6F3ED] pt-32 pb-24 md:pt-36 md:pb-28">
      <div className="pointer-events-none absolute -left-20 top-28 h-44 w-44 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-56 w-56 rounded-full bg-charcoal/5 blur-3xl" />

      <div className="container relative mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal/70">
            500+ Completed Interiors
          </span>
          <h1 className="mt-6 font-heading text-4xl font-light leading-tight tracking-tight text-charcoal md:text-6xl">
            Client Experiences
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal/60 md:text-lg">
            Crafted with trust, precision, and a deep respect for how every
            home should feel.
          </p>
          <p className="mt-5 text-sm uppercase tracking-[0.16em] text-charcoal/50">
            Average rating {averageRating} / 5
          </p>
        </motion.div>

        <div className="mt-14 hidden grid-cols-1 gap-6 md:grid md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
          {TESTIMONIALS.map((testimonial, idx) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={idx}
            />
          ))}
        </div>

        <div className="mt-12 md:hidden">
          <div className="-mx-6 overflow-hidden px-6">
            <div className="reviews-marquee-track flex w-max gap-4 py-2">
              {marqueeReviews.map((testimonial, idx) => (
                <TestimonialCard
                  key={`${testimonial.id}-${idx}`}
                  testimonial={testimonial}
                  index={idx % TESTIMONIALS.length}
                  compact
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
