"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    budget: "",
    projectType: "Complete Interior",
    timeline: "Immediately",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const textMessage = `Hello Weaverbird Team, I would like to book a consultation!%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Location:* ${formData.location}%0A*Budget:* ${formData.budget}%0A*Project Type:* ${formData.projectType}%0A*Timeline:* ${formData.timeline}`;
    
    // The target WhatsApp number
    const waNumber = "918919471571";
    const waUrl = `https://wa.me/${waNumber}?text=${textMessage}`;

    // Redirect to WhatsApp
    window.open(waUrl, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 md:p-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2 uppercase tracking-wide">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2 uppercase tracking-wide">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className="w-full border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent"
            placeholder="+91 98765 43210"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-charcoal mb-2 uppercase tracking-wide">Location *</label>
          <input
            type="text"
            id="location"
            name="location"
            required
            className="w-full border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent"
            placeholder="City, State"
            value={formData.location}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-charcoal mb-2 uppercase tracking-wide">Estimated Budget *</label>
          <input
            type="text"
            id="budget"
            name="budget"
            required
            className="w-full border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent"
            placeholder="e.g. $50,000"
            value={formData.budget}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="projectType" className="block text-sm font-medium text-charcoal mb-2 uppercase tracking-wide">Project Type</label>
          <select
            id="projectType"
            name="projectType"
            className="w-full border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent appearance-none"
            value={formData.projectType}
            onChange={handleChange}
          >
            <option value="Complete Interior">Complete Interior (End-to-End)</option>
            <option value="Living Room">Living Room</option>
            <option value="Bedroom">Bedroom</option>
            <option value="Kitchen & Dining">Kitchen & Dining</option>
            <option value="Commercial Space">Commercial Space (Cafe/Office)</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className="block text-sm font-medium text-charcoal mb-2 uppercase tracking-wide">Timeline</label>
          <select
            id="timeline"
            name="timeline"
            className="w-full border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors bg-transparent appearance-none"
            value={formData.timeline}
            onChange={handleChange}
          >
            <option value="Immediately">Immediately</option>
            <option value="Within 1 Month">Within 1 Month</option>
            <option value="1-3 Months">1-3 Months</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-center mt-12">
        <button
          type="submit"
          className="bg-charcoal text-white px-10 py-4 rounded-none font-medium hover:bg-gold transition-colors flex items-center gap-3 uppercase tracking-widest text-sm shadow-md"
        >
          <span>Send Request</span>
          <Send size={18} />
        </button>
      </div>
    </form>
  );
}
