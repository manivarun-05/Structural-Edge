"use client";

import { useState, useEffect } from "react";
import { Phone, MessageSquare, ArrowUp } from "lucide-react";

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Scroll visibility toggle
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Pre-configured WhatsApp details
  const whatsappNumber = "+917989396656";
  const whatsappMsg = encodeURIComponent(
    "Hello Structural Edge Consultants, I'd like to discuss a new engineering project."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      {/* Scroll to Top */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="p-3.5 rounded-full bg-white border border-card-border shadow-lg text-orange hover:bg-orange hover:text-white transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Direct Call Button */}
      <a
        href="tel:+917989396656"
        className="p-3.5 rounded-full bg-navy text-white shadow-lg hover:bg-navy/90 border border-slate-700 transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center focus:outline-none"
        aria-label="Call Founder"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* WhatsApp Quick Chat */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3.5 rounded-full bg-orange text-white shadow-lg hover:bg-orange/90 transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center focus:outline-none"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-current" />
      </a>
    </div>
  );
}

