"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Disable scrolling when preloader is active
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "unset";
    }, 2400);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-navy"
        >
          {/* Blueprint background lines for loading */}
          <div className="absolute inset-0 blueprint-bg opacity-20 pointer-events-none" />
          <div className="absolute inset-0 blueprint-axis opacity-10 pointer-events-none" />

          {/* Logo Animation */}
          <div className="relative flex flex-col items-center max-w-sm px-4">
            
            {/* SVG Wireframe skyscraper drawing (mimicking SEC logo icon) */}
            <div className="w-24 h-24 mb-6 relative">
              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-full text-royal"
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                {/* Building 1 (Background thin block) */}
                <motion.path 
                  d="M35,65 L35,35 L48,35 L48,65 Z" 
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
                
                {/* Building 2 (Tall Main Building in center) */}
                <motion.path 
                  d="M48,65 L48,15 L52,15 L52,65 Z" 
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                />

                {/* Building Lines/Windows */}
                {[20, 28, 36, 44, 52, 60].map((y, idx) => (
                  <motion.line
                    key={idx}
                    x1="48" y1={y} x2="52" y2={y}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: "easeInOut", delay: 0.4 + idx * 0.1 }}
                  />
                ))}

                {/* Burnt Orange slash line running through */}
                <motion.path 
                  d="M20,75 L80,25" 
                  stroke="#CC5500"
                  strokeWidth="3.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.9 }}
                />
              </svg>
            </div>

            {/* SEC Title drawing */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="text-center"
            >
              <h1 className="font-heading font-bold text-2xl tracking-widest text-white">
                STRUCTURAL EDGE
              </h1>
              <p className="font-sans text-[9px] font-semibold text-royal tracking-[0.3em] uppercase mt-1">
                Consultants
              </p>
              <p className="font-sans text-[10px] text-lightgray/60 tracking-wider mt-3 italic">
                Engineering Solutions Built on Precision
              </p>
            </motion.div>

            {/* Load indicator line */}
            <div className="w-48 h-[1px] bg-white/10 mt-8 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                className="absolute inset-y-0 w-24 bg-orange"
              />
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
