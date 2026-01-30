"use client";

import { useEffect, useState } from "react";

/**
 * CustomCursor Component
 * 
 * Creates an animated custom cursor that follows the mouse movement.
 * Features:
 * - Smooth cursor trail effect
 * - Color changes on hover over interactive elements
 * - Pointer effect on clickable items
 * - Responsive and performant
 */
export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Update cursor position on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Detect hover over interactive elements
    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Detect click state
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Add event listeners
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Find all interactive elements
    const interactiveElements = document.querySelectorAll(
      "a, button, input, select, textarea, [role='button'], [tabindex]"
    );

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-all duration-150 ease-out ${
          isHovering ? "scale-150" : "scale-100"
        } ${isClicking ? "scale-75" : ""}`}
        style={{
          transform: `translate(${position.x - 8}px, ${position.y - 8}px)`,
        }}
      >
        <div
          className={`w-4 h-4 rounded-full border-2 transition-colors duration-200 ${
            isHovering
              ? "bg-blue-500 border-blue-600"
              : "bg-transparent border-gray-800 dark:border-gray-200"
          }`}
        />
      </div>

      {/* Cursor trail/ring */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9998] transition-all duration-300 ease-out"
        style={{
          transform: `translate(${position.x - 20}px, ${position.y - 20}px)`,
        }}
      >
        <div
          className={`w-10 h-10 rounded-full border transition-all duration-300 ${
            isHovering
              ? "border-blue-400 opacity-60 scale-150"
              : "border-gray-300 dark:border-gray-600 opacity-40 scale-100"
          }`}
        />
      </div>

      {/* Hide default cursor on desktop */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
        @media (max-width: 768px) {
          * {
            cursor: auto !important;
          }
        }
      `}</style>
    </>
  );
}
