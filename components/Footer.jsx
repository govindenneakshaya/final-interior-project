import Link from "next/link";
import { MoveRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white py-20 border-t border-charcoal-light">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <span className="font-heading text-3xl font-bold tracking-tighter text-white">
                Weaver<span className="text-gold">bird</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed">
              Designing spaces that define luxury. We transform your vision into timeless, elegant interiors.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 tracking-wider uppercase text-gold">Explore</h4>
            <ul className="space-y-4 text-gray-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">Our Projects</Link>
              </li>
              <li>
                <Link href="/#consultation" className="hover:text-white transition-colors">Book Consultation</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 tracking-wider uppercase text-gold">Contact</h4>
            <ul className="space-y-4 text-gray-300">
              <li>
                <a href="tel:8919471571" className="hover:text-white transition-colors flex items-center gap-2">
                  +91 89194 71571
                </a>
              </li>
              <li>
                <a href="mailto:govindenneakshya@gmail.com" className="hover:text-white transition-colors break-words">
                  govindenneakshya@gmail.com
                </a>
              </li>
              <li className="pt-4">
                <Link href="/#consultation" className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors group">
                  <span className="uppercase tracking-wider font-medium text-sm">Let's work together</span>
                  <MoveRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-charcoal-light pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Weaverbird Interior Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
            <Link href="#" className="hover:text-white transition-colors">Pinterest</Link>
            <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
