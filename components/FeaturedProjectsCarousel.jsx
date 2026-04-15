"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export default function FeaturedProjectsCarousel({
  projects,
  autoPlayMs = 3200
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = projects.length;
  const activeProject = useMemo(
    () => projects[activeIndex] ?? projects[0],
    [activeIndex, projects]
  );

  useEffect(() => {
    if (total <= 1) return;

    const interval = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, autoPlayMs);

    return () => window.clearInterval(interval);
  }, [autoPlayMs, total]);

  const goTo = (index) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  if (!projects || projects.length === 0) return null;

  return (
    <section className="relative w-full max-w-6xl mx-auto">
      <div className="overflow-hidden rounded-none md:rounded-3xl bg-nude shadow-2xl">
        <div className="relative h-[480px] w-full sm:h-[500px] lg:h-[600px]">
          <AnimatePresence custom={direction} mode="wait">
            <motion.article
              key={activeProject.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 70 : -70 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -70 : 70 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <div className="relative h-full">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={activeIndex === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
              </div>

              <div className="absolute inset-0 flex items-end p-6 sm:p-12 text-white">
                <div>
                  <p className="mb-4 inline-flex rounded-full bg-white/20 backdrop-blur-md px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white">
                    Featured {activeProject.category}
                  </p>
                  <h3 className="mb-4 max-w-3xl text-3xl font-light sm:text-4xl lg:text-5xl font-heading">
                    {activeProject.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base font-light">
                    {activeProject.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href="/projects"
                      className="inline-flex rounded-full bg-gold px-6 py-3 text-sm tracking-wide uppercase font-medium text-white transition hover:bg-gold-hover shadow-lg"
                    >
                      View Portfolio
                    </Link>
                    <Link
                      href="/#consultation"
                      className="inline-flex rounded-full px-6 py-3 text-sm tracking-wide uppercase font-medium text-white transition hover:bg-white/10 backdrop-blur-md border border-white/30"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {total > 1 && (
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1.5 bg-white/10">
              <motion.div
                key={`progress-${activeIndex}`}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: autoPlayMs / 1000, ease: "linear" }}
                className="h-full bg-gold"
              />
            </div>
          )}
        </div>
      </div>

      {total > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-3">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Go to featured project ${index + 1}`}
                onClick={() => goTo(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-10 bg-gold"
                    : "w-2.5 bg-charcoal/20 hover:bg-charcoal/40"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="rounded-full px-4 py-2 text-[10px] sm:text-xs font-medium uppercase tracking-[0.15em] text-charcoal transition hover:bg-gold hover:text-white border border-charcoal/10"
            >
              Back
            </button>
            <button
              type="button"
              onClick={goNext}
              className="rounded-full px-4 py-2 text-[10px] sm:text-xs font-medium uppercase tracking-[0.15em] text-charcoal transition hover:bg-gold hover:text-white border border-charcoal/10"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
