// app/layout.jsx
"use client";

import "../styles/globals.css";
import Navbar from "@/components/Navbar";
import MainLoader from "@/components/MainLoader";
import { useEffect, useState } from "react";

export default function RootLayout({ children }) {
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("/api/profile/getProfile")
      .then((res) => res.json())
      .then((data) => {
        if (data && data[0]) {
          setAuthenticated(true);
        } else {
          setAuthenticated(false);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Profile fetch error:", err);
        setAuthenticated(false);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <html>
        <body>
          <MainLoader />
        </body>
      </html>
    );
  }

  return (
    <html>
      <head>
        <title>Techutsav</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif" }}>
        
        {children}
      </body>
    </html>
  );
}
