"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styled from "styled-components";
import RegistrationFlow from "@/components/auth/RegistrationFlow";
import Navbar from "@/components/Navbar";

const theme = {
  eerieBlack: "#0f172a",
  berkeleyBlue: "#6366f1",
  uclaBlue: "#8b5cf6",
  columbiaBlue: "#e0e7ff",
  aliceBlue: "#f8fafc",
  accentCyan: "#06b6d4",
};

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 80px);
  padding: 2rem;
  position: relative;
  z-index: 10;
`;

const UnifiedCard = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  max-width: 1100px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  border: 2px solid rgba(99, 102, 241, 0.2);
  box-shadow: 0 20px 60px rgba(99, 102, 241, 0.3);
  overflow: hidden;
  
  @media (max-width: 968px) {
    flex-direction: column;
    max-width: 100%;
  }
`;

const ImageSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%);
  
  @media (max-width: 968px) {
    padding: 2rem 1.5rem;
  }
`;

const ImageContent = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: ${theme.eerieBlack};
`;

const WelcomeText = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  margin-top: 1.5rem;
  background: linear-gradient(135deg, ${theme.berkeleyBlue}, ${theme.uclaBlue});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 968px) {
    font-size: 2rem;
    margin-top: 1rem;
  }
`;

const SubText = styled.p`
  font-size: 1.1rem;
  color: ${theme.eerieBlack};
  opacity: 0.9;
  line-height: 1.6;
  max-width: 400px;
  
  @media (max-width: 968px) {
    font-size: 1rem;
  }
`;

const FormSection = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2.5rem;
  background: rgba(255, 255, 255, 0.05);
  
  @media (max-width: 968px) {
    padding: 2rem 1.5rem;
  }
`;

export default function RegisterPage() {
    const vantaRef = useRef(null);
    const vantaEffect = useRef(null);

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
        <div className="relative min-h-screen w-full">
            {/* Navbar */}
            <Navbar authenticated={false} />
            
            {/* Vanta.js NET 3D Background */}
            <div 
                ref={vantaRef}
                className="fixed inset-0 w-full h-full z-0"
                style={{
                    minHeight: "100vh",
                }}
            />

            {/* Overlay gradient for improved content visibility */}
            <div
                className="fixed inset-0 w-full h-full z-0"
                style={{
                    background: "linear-gradient(to bottom, rgba(248,250,252,0.3), rgba(248,250,252,0.5))",
                }}
            />

            {/* Content */}
            <Container>
                <UnifiedCard>
                    <ImageSection>
                        <ImageContent>
                            <div style={{ marginBottom: '1rem' }}>
                                <Image 
                                    src="/logo.png" 
                                    alt="TCE Logo" 
                                    width={100} 
                                    height={100}
                                    style={{ borderRadius: '50%', boxShadow: '0 10px 30px rgba(99, 102, 241, 0.3)' }}
                                />
                            </div>
                            <WelcomeText>Join Us!</WelcomeText>
                            <SubText>
                                Be part of the biggest tech symposium. 
                                Register now to unlock exclusive access to events, workshops, and networking opportunities.
                            </SubText>
                        </ImageContent>
                    </ImageSection>
                    
                    <FormSection>
                        <RegistrationFlow />
                    </FormSection>
                </UnifiedCard>
            </Container>
        </div>
    );
}
