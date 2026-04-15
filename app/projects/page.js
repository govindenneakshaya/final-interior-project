"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import FilterButtons from "@/components/FilterButtons";

const CATEGORIES = ["Houses", "Apartments", "Villas", "Hospitals", "Malls", "Cafes"];

const MOCK_PROJECTS = [
  {
    id: 1,
    title: "The Golden Era Living",
    category: "Houses",
    description: "A blend of classic architecture with modern nude and gold accents.",
    image: "/assets/living_room.png",
  },
  {
    id: 2,
    title: "Serene Minimalist Bedroom",
    category: "Apartments",
    description: "Cozy, earthy tones creating the perfect personal sanctuary.",
    image: "/assets/homely-bedroom.jpeg",
  },
  {
    id: 3,
    title: "Azure Marina Villa",
    category: "Villas",
    description: "Double height ceiling with sweeping glass windows and sophisticated decor.",
    image: "/assets/luxury-villa.jpeg",
  },
  {
    id: 4,
    title: "The Luxe Brew",
    category: "Cafes",
    description: "An elegant cafe setting with warm ambient lighting and gold details.",
    image: "/assets/luxury-kitchen.jpeg",
  },
  {
    id: 5,
    title: "Grand Horizon Mall",
    category: "Malls",
    description: "Expansive luxury retail space focused on natural light and premium materials.",
    image: "/assets/hero_bg.png",
  },
  {
    id: 6,
    title: "Healing Spaces",
    category: "Hospitals",
    description: "A calming, modern healthcare environment designed for wellness and comfort.",
    image: "/assets/premium-house.jpeg",
  }
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All" 
    ? MOCK_PROJECTS 
    : MOCK_PROJECTS.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-nude pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-charcoal mb-6 tracking-tight">Our Selected Works</h1>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto font-light">
            Explore our portfolio of meticulously designed spaces. From cozy minimal apartments to sprawling luxury villas, we bring vision to life.
          </p>
        </motion.div>

        <FilterButtons 
          categories={CATEGORIES} 
          activeFilter={activeFilter} 
          setActiveFilter={setActiveFilter} 
        />

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-20 text-charcoal/50"
          >
            <p className="text-xl font-light">No projects found in this category yet.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
