"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { HelpCircle } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImage = "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
  afterImage = "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80",
  beforeLabel = "Before (Structural Issues)",
  afterLabel = "After (SEC Retrofitting)",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Slider Container */}
      <div 
        ref={containerRef}
        className="relative w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-card-border cursor-ew-resize select-none bg-navy"
      >
        {/* After Image (Base) */}
        <div className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 w-full h-full">
            {/* Direct fallback styling if image doesn't exist */}
            <div className="absolute inset-0 bg-gradient-to-tr from-navy to-orange/80 flex flex-col items-center justify-center p-6 text-white text-center">
              <h4 className="font-heading font-bold text-xl mb-2">Modern Reinforced Structure</h4>
              <p className="text-sm text-lightgray/80 max-w-md">Completed concrete foundation with fiber wrap retrofitting and load-bearing steel column reinforcement.</p>
            </div>
            {/* After Image */}
            <Image
              src={afterImage}
              alt="After SEC Retrofitting"
              fill
              sizes="(max-w-7xl) 100vw, 1200px"
              priority
              className="object-cover pointer-events-none"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
              }}
            />
          </div>
          <span className="absolute bottom-4 right-4 z-10 px-3 py-1 rounded bg-orange/95 text-white font-sans text-xs font-semibold uppercase tracking-wider shadow">
            {afterLabel}
          </span>
        </div>

        {/* Before Image (Clipped Overlay) */}
        <div 
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <div className="absolute inset-0 w-full h-full bg-navy/80">
            {/* Fallback styling for before */}
            <div className="absolute inset-0 bg-navy/95 flex flex-col items-center justify-center p-6 text-white text-center border-r border-orange/50">
              <h4 className="font-heading font-bold text-xl mb-2 text-orange">Aged Distressed Concrete</h4>
              <p className="text-sm text-lightgray/70 max-w-md">Foundation displaying severe shear cracks, spalling concrete, and corroded rebar reinforcement.</p>
            </div>
            {/* Before Image */}
            <Image
              src={beforeImage}
              alt="Before Retrofitting"
              fill
              sizes="(max-w-7xl) 100vw, 1200px"
              priority
              className="object-cover pointer-events-none"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
              }}
            />
          </div>
          <span className="absolute bottom-4 left-4 z-10 px-3 py-1 rounded bg-navy/95 border border-orange/40 text-orange font-sans text-xs font-semibold uppercase tracking-wider shadow">
            {beforeLabel}
          </span>
        </div>

        {/* Slider Handle Divider */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 flex items-center justify-center"
          style={{ left: `${sliderPosition}%` }}
          onPointerDown={handlePointerDown}
        >
          <div className="w-10 h-10 rounded-full bg-white dark:bg-navy border border-orange shadow-lg flex items-center justify-center select-none transform -translate-x-1/2">
            <svg className="w-6 h-6 text-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 4 4 4m8 0l4-4-4-4" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2 mt-4 text-xs text-navy/70 dark:text-lightgray/70">
        <HelpCircle className="w-4 h-4 text-orange" />
        <span>Drag the slider horizontally to view structural differences.</span>
      </div>
    </div>
  );
}
