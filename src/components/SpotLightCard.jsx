"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const SpotlightCard = ({ name, onClick }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className="card-spotlight w-full cursor-pointer group"
      style={{
        position: "relative",
        marginBottom: "30px",
        overflow: "hidden",
        borderRadius: "16px",
        background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)",
        height: "200px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        border: "1px solid rgba(99, 102, 241, 0.3)",
      }}
      whileHover={{
        scale: 1.05,
        transition: { 
          type: "spring",
          stiffness: 300,
          damping: 20
        }
      }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
    >
      {/* Dark purple overlay base */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(30, 27, 75, 0.6)",
          pointerEvents: "none",
        }}
      />

      {/* Animated spotlight that follows mouse - enhanced on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 300px at ${mousePosition.x}% ${mousePosition.y}%, rgba(99, 102, 241, 0.6) 0%, rgba(139, 92, 246, 0.4) 30%, rgba(6, 182, 212, 0.2) 50%, transparent 70%)`,
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
        animate={{
          background: `radial-gradient(circle 300px at ${mousePosition.x}% ${mousePosition.y}%, rgba(99, 102, 241, 0.6) 0%, rgba(139, 92, 246, 0.4) 30%, rgba(6, 182, 212, 0.2) 50%, transparent 70%)`,
        }}
        transition={{ duration: 0.1 }}
      />

      {/* Bright spotlight center on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 150px at ${mousePosition.x}% ${mousePosition.y}%, rgba(255, 255, 255, 0.15) 0%, rgba(99, 102, 241, 0.3) 40%, transparent 70%)`,
          pointerEvents: "none",
          filter: "blur(20px)",
        }}
        animate={{
          background: `radial-gradient(circle 150px at ${mousePosition.x}% ${mousePosition.y}%, rgba(255, 255, 255, 0.15) 0%, rgba(99, 102, 241, 0.3) 40%, transparent 70%)`,
        }}
        transition={{ duration: 0.1 }}
      />

      {/* Shimmer effect - enhanced */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(99, 102, 241, 0.6) 30%, rgba(255, 255, 255, 0.4) 50%, rgba(139, 92, 246, 0.6) 70%, transparent 100%)",
          transform: "translateX(-100%)",
        }}
        animate={{
          transform: ["translateX(-100%)", "translateX(200%)"],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatDelay: 2,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <motion.h2 
        className="text-2xl font-bold text-white relative z-10 drop-shadow-lg"
        style={{ 
          fontFamily: "'Space Grotesk', sans-serif",
          textShadow: "0 0 20px rgba(99, 102, 241, 0.5)",
        }}
        whileHover={{ 
          scale: 1.1,
          textShadow: "0 0 30px rgba(99, 102, 241, 0.8), 0 0 40px rgba(139, 92, 246, 0.6)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        {name}
      </motion.h2>
      <motion.button
        className="mt-3 px-5 py-2 backdrop-blur-sm rounded-full text-sm font-semibold transition-all relative z-10 border"
        style={{ 
          color: "#ffffff",
          fontFamily: "'Inter', sans-serif",
          background: "rgba(99, 102, 241, 0.2)",
          borderColor: "rgba(99, 102, 241, 0.4)",
          boxShadow: "0 0 15px rgba(99, 102, 241, 0.3)",
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        whileHover={{ 
          scale: 1.1,
          background: "rgba(99, 102, 241, 0.4)",
          borderColor: "rgba(99, 102, 241, 0.6)",
          boxShadow: "0 0 25px rgba(99, 102, 241, 0.6)",
        }}
        whileTap={{ scale: 0.95 }}
      >
        See More →
      </motion.button>

      {/* Animated border glow - enhanced */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
        style={{
          border: "2px solid rgba(99, 102, 241, 0.6)",
          boxShadow: "0 0 40px rgba(99, 102, 241, 0.8), inset 0 0 40px rgba(139, 92, 246, 0.4), 0 0 60px rgba(6, 182, 212, 0.3)",
          pointerEvents: "none",
        }}
        animate={{
          boxShadow: [
            "0 0 40px rgba(99, 102, 241, 0.8), inset 0 0 40px rgba(139, 92, 246, 0.4), 0 0 60px rgba(6, 182, 212, 0.3)",
            "0 0 60px rgba(99, 102, 241, 1), inset 0 0 60px rgba(139, 92, 246, 0.6), 0 0 80px rgba(6, 182, 212, 0.5)",
            "0 0 40px rgba(99, 102, 241, 0.8), inset 0 0 40px rgba(139, 92, 246, 0.4), 0 0 60px rgba(6, 182, 212, 0.3)",
          ],
          borderColor: [
            "rgba(99, 102, 241, 0.6)",
            "rgba(139, 92, 246, 0.8)",
            "rgba(99, 102, 241, 0.6)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
};

export default SpotlightCard;
