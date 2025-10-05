"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function FloatingLights() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const lights = [
    { color: "rgba(255, 215, 0, 0.3)", size: 200, speed: 0.05 },
    { color: "rgba(224, 17, 95, 0.3)", size: 150, speed: 0.08 },
    { color: "rgba(80, 200, 120, 0.3)", size: 180, speed: 0.06 },
    { color: "rgba(153, 102, 204, 0.3)", size: 160, speed: 0.07 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {lights.map((light, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full blur-3xl"
          style={{
            width: light.size,
            height: light.size,
            background: light.color,
          }}
          animate={{
            x: mousePosition.x * light.speed - light.size / 2,
            y: mousePosition.y * light.speed - light.size / 2,
          }}
          transition={{
            type: "spring",
            damping: 30,
            stiffness: 200,
          }}
        />
      ))}
    </div>
  );
}
