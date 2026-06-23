/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel = 'Avant',
  afterLabel = 'Après',
  className = '',
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.getBoundingClientRect().width);
      }
    };

    updateWidth();

    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });
    resizeObserver.observe(containerRef.current);

    window.addEventListener('resize', updateWidth);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className={`relative select-none overflow-hidden rounded-2xl shadow-lg border border-gold-accent/10 aspect-4/3 cursor-ew-resize ${className}`}
      onMouseDown={(e) => {
        e.preventDefault();
        setIsDragging(true);
        handleMove(e.clientX);
      }}
      onTouchStart={() => {
        setIsDragging(true);
      }}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* After image - Background */}
      <img
        src={after}
        alt="Après"
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute bottom-4 right-4 bg-charcoal/80 backdrop-blur-xs text-soft-bg text-xs font-semibold py-1 px-3.5 rounded-full z-10 uppercase tracking-widest border border-gold-accent/30 pointer-events-none">
        {afterLabel}
      </div>

      {/* Before image - Overlay */}
      <div
        className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none transition-all duration-75"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={before}
          alt="Avant"
          className="absolute inset-0 w-full h-full object-cover max-w-none"
          style={{ width: containerWidth ? `${containerWidth}px` : '100%' }}
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute bottom-4 left-4 bg-rose-dark/80 backdrop-blur-xs text-soft-bg text-xs font-medium py-1 px-3.5 rounded-full z-10 uppercase tracking-widest border border-rose-accent/30 pointer-events-none">
        {beforeLabel}
      </div>

      {/* Slider Line & Handle */}
      <div
        className="absolute inset-y-0 z-20 w-1 bg-white/70 backdrop-blur-xs shadow-md pointer-events-none cursor-ew-resize transition-all duration-75"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-white border-2 border-rose-accent rounded-full shadow-lg flex items-center justify-center pointer-events-auto">
          <svg
            className="w-5 h-5 text-rose-dark"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M8 9l-4 4 4 4m8 0l4-4-4-4"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
