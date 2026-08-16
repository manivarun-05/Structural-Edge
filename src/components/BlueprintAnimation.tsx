"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function BlueprintAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineDrawProgress = useTransform(scrollYProgress, [0.1, 0.5], [1, 0]);
  const fillOpacity = useTransform(scrollYProgress, [0.45, 0.75], [0, 1]);
  const blueprintOpacity = useTransform(scrollYProgress, [0.65, 0.85], [1, 0.25]);
  const scale = useTransform(scrollYProgress, [0.1, 0.7], [0.92, 1]);
  const yOffset = useTransform(scrollYProgress, [0.1, 0.7], [50, 0]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full min-h-[500px] flex items-center justify-center py-12 overflow-hidden bg-light-gray dark:bg-navy/40 rounded-3xl border border-card-border"
    >
      {/* Grid Blueprint Overlay */}
      <div className="absolute inset-0 blueprint-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 blueprint-axis opacity-20 pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-25 pointer-events-none" />

      {/* Animation wrapper */}
      <motion.div 
        style={{ scale, y: yOffset }}
        className="relative z-10 w-full max-w-xl aspect-[4/3] flex items-center justify-center px-4"
      >
        <svg 
          viewBox="0 0 400 300" 
          className="w-full h-full text-orange"
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.2"
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          {/* Construction Dimension Grid Lines */}
          <motion.g style={{ opacity: blueprintOpacity }}>
            <line x1="20" y1="280" x2="380" y2="280" stroke="rgba(11, 31, 58, 0.15)" strokeWidth="0.5" strokeDasharray="4,4" />
            <line x1="50" y1="20" x2="50" y2="280" stroke="rgba(11, 31, 58, 0.15)" strokeWidth="0.5" strokeDasharray="4,4" />
            <line x1="350" y1="20" x2="350" y2="280" stroke="rgba(11, 31, 58, 0.15)" strokeWidth="0.5" strokeDasharray="4,4" />
            
            {/* Axis Annotations */}
            <text x="12" y="284" className="font-sans text-[8px] fill-navy/60" textAnchor="end">0.00</text>
            <text x="355" y="284" className="font-sans text-[8px] fill-navy/60">X-AXIS</text>
            <text x="54" y="25" className="font-sans text-[8px] fill-navy/60">Y-AXIS</text>
          </motion.g>

          {/* Building Solid Fill Structure (Fades in on scroll) */}
          <motion.g style={{ opacity: fillOpacity }}>
            {/* Base Block */}
            <rect x="100" y="220" width="200" height="60" fill="url(#building-gradient)" stroke="#CC5500" strokeWidth="2" rx="4" />
            
            {/* Tower Body Tier 1 */}
            <rect x="130" y="140" width="140" height="80" fill="url(#building-gradient)" stroke="#CC5500" strokeWidth="2" rx="3" />
            
            {/* Tower Body Tier 2 */}
            <rect x="160" y="70" width="80" height="70" fill="url(#building-gradient)" stroke="#CC5500" strokeWidth="2" rx="2" />
            
            {/* Spire */}
            <line x1="200" y1="20" x2="200" y2="70" stroke="#CC5500" strokeWidth="3" />
            
            {/* Glowing Accent Spire Tip */}
            <circle cx="200" cy="20" r="3" fill="#CC5500" className="animate-pulse" />
          </motion.g>

          {/* Blueprint Skeleton Grid Lines (Drawn and slowly fades) */}
          <motion.g style={{ opacity: blueprintOpacity }}>
            
            {/* Outer skeleton structure */}
            <motion.path 
              d="M100,280 L100,220 L300,220 L300,280" 
              strokeWidth="1.5"
              style={{ pathLength: lineDrawProgress }}
            />
            <motion.path 
              d="M130,220 L130,140 L270,140 L270,220" 
              strokeWidth="1.5"
              style={{ pathLength: lineDrawProgress }}
            />
            <motion.path 
              d="M160,140 L160,70 L240,70 L240,140" 
              strokeWidth="1.5"
              style={{ pathLength: lineDrawProgress }}
            />

            {/* Truss Cross Bracing (Structural engineering details) */}
            <motion.path 
              d="M100,280 L150,220 M150,280 L100,220 M150,280 L200,220 M200,280 L150,220 M200,280 L250,220 M250,280 L200,220 M250,280 L300,220 M300,280 L250,220"
              stroke="rgba(11, 31, 58, 0.3)"
              strokeWidth="0.8"
              style={{ pathLength: lineDrawProgress }}
            />
            <motion.path 
              d="M130,220 L200,140 M200,220 L130,140 M200,220 L270,140 M270,220 L200,140"
              stroke="rgba(11, 31, 58, 0.3)"
              strokeWidth="0.8"
              style={{ pathLength: lineDrawProgress }}
            />
            <motion.path 
              d="M160,140 L200,70 M200,140 L160,70 M200,140 L240,70 M240,140 L200,70"
              stroke="rgba(11, 31, 58, 0.3)"
              strokeWidth="0.8"
              style={{ pathLength: lineDrawProgress }}
            />

            {/* Columns & Foundation piles */}
            <motion.path 
              d="M110,280 L110,295 M150,280 L150,295 M200,280 L200,295 M250,280 L250,295 M290,280 L290,295"
              stroke="#0B1F3A"
              strokeWidth="2"
              style={{ pathLength: lineDrawProgress }}
            />
          </motion.g>

          {/* Defs for gradients */}
          <defs>
            <linearGradient id="building-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CC5500" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>

        {/* Dynamic labels floating */}
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0.1, 0.45], [1, 0]) }}
          className="absolute top-4 left-4 bg-white/95 dark:bg-navy/95 border border-orange/20 px-3 py-1.5 rounded-md shadow-sm pointer-events-none"
        >
          <span className="font-heading text-[10px] font-bold text-orange uppercase tracking-wider block">Phase 1: Analysis</span>
          <span className="font-sans text-[11px] text-navy dark:text-lightgray">Generating structural model skeleton</span>
        </motion.div>

        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0.5, 0.8], [0, 1]) }}
          className="absolute bottom-4 right-4 bg-white/95 dark:bg-navy/95 border border-orange/30 px-3 py-1.5 rounded-md shadow-md pointer-events-none"
        >
          <span className="font-heading text-[10px] font-bold text-orange uppercase tracking-wider block">Phase 2: Final Design</span>
          <span className="font-sans text-[11px] text-navy dark:text-lightgray">Solid verified IS-compliant geometry</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
