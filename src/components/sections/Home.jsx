"use client";

import React, { useState, useEffect, useRef } from "react";
import { Link as ScrollLink } from "react-scroll";
import Link from "next/link";
import { useMediaQuery } from "@mui/material";
import "@/styles/button.css";
import CountdownTimer from "@/components/CountdownTImer";

// Modern tech theme
const theme = {
  eerieBlack: "#0f172a", // Deep slate
  berkeleyBlue: "#6366f1", // Indigo primary
  uclaBlue: "#8b5cf6", // Purple secondary
  columbiaBlue: "#e0e7ff", // Light indigo
  aliceBlue: "#f8fafc", // Light background
  accentCyan: "#06b6d4", // Cyan accent
};

const Home = ({ authenticated }) => {
  const [isRegisterHovered, setIsRegisterHovered] = useState(false);
  const [isLoginHovered, setIsLoginHovered] = useState(false);
  const [isExploreHovered, setIsExploreHovered] = useState(false);
  const [isProfileHovered, setIsProfileHovered] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Decoding the Digital: Unveiling the future of tech.";
  const isDesktop = useMediaQuery("(min-width:900px)");
  const isTablet = useMediaQuery("(min-width:600px)");
  const isMobile = useMediaQuery("(max-width:480px)");
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

  // Typing effect
  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText((prev) => prev + fullText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  // Vanta.js NET effect
  useEffect(() => {
    let effect = null;
    
    const loadVanta = async () => {
      // Load Three.js
      if (!window.THREE) {
        const threeScript = document.createElement("script");
        threeScript.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js";
        threeScript.async = true;
        document.body.appendChild(threeScript);
        
        await new Promise((resolve) => {
          threeScript.onload = resolve;
        });
      }

      // Load Vanta NET
      if (!window.VANTA) {
        const vantaScript = document.createElement("script");
        vantaScript.src = "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.net.min.js";
        vantaScript.async = true;
        document.body.appendChild(vantaScript);
        
        await new Promise((resolve) => {
          vantaScript.onload = resolve;
        });
      }

      // Initialize Vanta effect
      if (window.VANTA && vantaRef.current) {
        effect = window.VANTA.NET({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00,
          color: 0x6366f1, // Indigo color matching theme
          backgroundColor: 0xf8fafc, // Light background matching theme
          points: 12.00,
          maxDistance: 20.00,
          spacing: 15.00,
        });
        vantaEffect.current = effect;
      }
    };

    loadVanta();

    // Cleanup
    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
      }
    };
  }, []);

  return (
    <section id="home" className="relative w-full min-h-screen bg-white">
      {/* Vanta.js NET 3D Background */}
      <div 
        ref={vantaRef}
        className="absolute inset-0 w-full h-full z-0"
        style={{
          minHeight: "100vh",
        }}
      />

      {/* Overlay gradient for improved content visibility */}
      <div
        className="absolute inset-0 w-full h-full z-0"
        style={{
          background: "linear-gradient(to bottom, rgba(248,250,252,0.3), rgba(248,250,252,0.5))",
        }}
      ></div>

      {/* Center content */}
      <div className="flex flex-col items-center justify-center w-full py-10 sm:py-16 md:py-20 px-4 sm:px-6 relative z-10">
        <div className="flex flex-col items-center text-center w-full max-w-6xl">
          {/* College name banner */}
          <div
            className="mb-4 sm:mb-8 p-1 sm:p-2 px-3 sm:px-6 rounded-full backdrop-blur-sm shadow-lg animate-pulse-subtle"
            style={{
              backgroundColor: `${theme.uclaBlue}20`,
              border: `1px solid ${theme.columbiaBlue}40`,
            }}
          >
            <p
              className="text-xs sm:text-sm lg:text-lg tracking-widest font-semibold"
              style={{ color: theme.berkeleyBlue }}
            >
              THIAGARAJAR COLLEGE OF ENGINEERING PRESENTS
            </p>
          </div>

          {/* PANORAMA'25 title */}
          <div className="relative">
            <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wider relative z-20 animate-fade-in-up">
              <span
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B385F] to-[#3373B0] animate-text-shimmer"
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.berkeleyBlue}, ${theme.uclaBlue}, ${theme.berkeleyBlue})`,
                  backgroundSize: "200% auto",
                }}
              >
                PANORAMA'25
              </span>
            </h1>
          </div>

          {/* Date banner */}
          <div
            className="mt-4 sm:mt-6 px-4 sm:px-6 py-1 sm:py-2 rounded-full backdrop-blur-sm animate-float-enhanced shadow-md"
            style={{
              backgroundColor: `${theme.uclaBlue}20`,
              border: `1px solid ${theme.columbiaBlue}40`,
            }}
          >
            <p
              className="text-sm sm:text-lg lg:text-xl font-bold tracking-wider"
              style={{ color: theme.berkeleyBlue }}
            >
              <span
                className="text-transparent bg-clip-text bg-gradient-to-r animate-text-shimmer"
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.eerieBlack}, ${theme.berkeleyBlue}, ${theme.eerieBlack})`,
                  backgroundSize: "200% auto",
                }}
              ></span>
              On 20th March
            </p>
          </div>

          {/* CountdownTimer */}
          <div className="mt-4 sm:mt-6 animate-fade-in">
            <CountdownTimer targetDate="2025-03-20T00:00:00" />
          </div>

          {/* Typed text */}
          <div className="h-12 sm:h-16 flex items-center justify-center mt-2 sm:mt-4">
            <p
              className="text-lg sm:text-xl lg:text-2xl min-h-[24px] sm:min-h-[28px] px-2"
              style={{ color: theme.berkeleyBlue }}
            >
              {typedText}
              <span className="animate-blink">|</span>
            </p>
          </div>

          {/* Edition banner */}
          <div
            className="mb-4 sm:mb-6 p-1 sm:p-2 px-3 sm:px-6 rounded-full backdrop-blur-sm shadow-md animate-pulse-subtle"
            style={{
              backgroundColor: `${theme.uclaBlue}15`,
              border: `1px solid ${theme.columbiaBlue}30`,
              marginTop: "0.5rem",
              maxWidth: isMobile ? "90%" : "100%",
            }}
          >
            <p
              className="text-sm sm:text-lg lg:text-xl font-bold tracking-wider"
              style={{ color: theme.berkeleyBlue }}
            >
              <span
                className="text-transparent bg-clip-text bg-gradient-to-r animate-text-shimmer"
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.eerieBlack}, ${theme.berkeleyBlue}, ${theme.eerieBlack})`,
                  backgroundSize: "200% auto",
                }}
              >
                5th EDITION
              </span>{" "}
              • 500+ PARTICIPANTS
            </p>
          </div>

          {/* Authentication-dependent content */}
          {authenticated ? (
            <div className="flex flex-col items-center gap-3 sm:gap-6 mt-4 sm:mt-6 animate-fade-in">
              <p
                className="text-xl sm:text-2xl font-semibold filter drop-shadow-sm"
                style={{ color: theme.berkeleyBlue }}
              >
                Welcome, {sessionStorage.getItem("name")}
              </p>
              {/* Button layout: Stack on mobile, side by side on tablet and up */}
              <div className="flex gap-3 sm:gap-5 flex-col sm:flex-row w-full sm:w-auto px-4 sm:px-0">
                <ScrollLink
                  to="events"
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-md text-center cursor-pointer transition-all duration-300 relative overflow-hidden shadow-md hover:shadow-lg w-full"
                  style={{
                    backgroundColor: isExploreHovered ? theme.berkeleyBlue : "white",
                    color: isExploreHovered ? "white" : theme.berkeleyBlue,
                    border: `2px solid ${theme.berkeleyBlue}`,
                  }}
                  onMouseEnter={() => setIsExploreHovered(true)}
                  onMouseLeave={() => setIsExploreHovered(false)}
                >
                  <span className="relative z-10">Explore</span>
                  <span
                    className="absolute inset-0 -z-10 transition-transform duration-300 ease-in-out"
                    style={{
                      transform: isExploreHovered ? "translateY(0)" : "translateY(100%)",
                      background: `linear-gradient(45deg, ${theme.berkeleyBlue}, ${theme.uclaBlue})`,
                    }}
                  ></span>
                </ScrollLink>
                <Link
                  href="/profile"
                  className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-md text-center transition-all duration-300 relative overflow-hidden shadow-md hover:shadow-lg w-full"
                  style={{
                    backgroundColor: isProfileHovered ? theme.uclaBlue : "white",
                    color: isProfileHovered ? "white" : theme.uclaBlue,
                    border: `2px solid ${theme.uclaBlue}`,
                  }}
                  onMouseEnter={() => setIsProfileHovered(true)}
                  onMouseLeave={() => setIsProfileHovered(false)}
                >
                  <span className="relative z-10">Profile</span>
                  <span
                    className="absolute inset-0 -z-10 transition-transform duration-300 ease-in-out"
                    style={{
                      transform: isProfileHovered ? "translateY(0)" : "translateY(100%)",
                      background: `linear-gradient(45deg, ${theme.uclaBlue}, ${theme.columbiaBlue})`,
                    }}
                  ></span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex gap-5 mt-8 sm:flex-row flex-col animate-fade-in">
              <Link
                href="/signup"
                className="px-8 py-3 rounded-md text-center transition-all duration-300 relative overflow-hidden shadow-md hover:shadow-lg"
                style={{
                  backgroundColor: isRegisterHovered ? theme.berkeleyBlue : "white",
                  color: isRegisterHovered ? "white" : theme.berkeleyBlue,
                  border: `2px solid ${theme.berkeleyBlue}`,
                }}
                onMouseEnter={() => setIsRegisterHovered(true)}
                onMouseLeave={() => setIsRegisterHovered(false)}
              >
                <span className="relative z-10">Register</span>
                <span
                  className="absolute inset-0 -z-10 transition-transform duration-300 ease-in-out"
                  style={{
                    transform: isRegisterHovered ? "translateY(0)" : "translateY(100%)",
                    background: `linear-gradient(45deg, ${theme.berkeleyBlue}, ${theme.uclaBlue})`,
                  }}
                ></span>
              </Link>
              <Link
                href="/login"
                className="px-8 py-3 rounded-md text-center transition-all duration-300 relative overflow-hidden shadow-md hover:shadow-lg"
                style={{
                  backgroundColor: isLoginHovered ? theme.uclaBlue : "white",
                  color: isLoginHovered ? "white" : theme.uclaBlue,
                  border: `2px solid ${theme.uclaBlue}`,
                }}
                onMouseEnter={() => setIsLoginHovered(true)}
                onMouseLeave={() => setIsLoginHovered(false)}
              >
                <span className="relative z-10">Login</span>
                <span
                  className="absolute inset-0 -z-10 transition-transform duration-300 ease-in-out"
                  style={{
                    transform: isLoginHovered ? "translateY(0)" : "translateY(100%)",
                    background: `linear-gradient(45deg, ${theme.uclaBlue}, ${theme.columbiaBlue})`,
                  }}
                ></span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Home;
