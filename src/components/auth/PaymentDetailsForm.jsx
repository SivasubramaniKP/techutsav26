"use client";  // Ensures this component runs only on the client

import { useState, useEffect } from "react";
import styled, { ThemeProvider } from "styled-components";
import { FiDownload } from "react-icons/fi";

const theme = {
  eerieBlack: "#0f172a", // Deep slate
  berkeleyBlue: "#6366f1", // Indigo primary
  uclaBlue: "#8b5cf6", // Purple secondary
  columbiaBlue: "#e0e7ff", // Light indigo
  aliceBlue: "#f8fafc", // Light background
  accentCyan: "#06b6d4", // Cyan accent
};

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  background: transparent;
  width: 100%;
  max-width: 400px;
  margin: auto;
`;

const FormTitle = styled.h2`
  color: ${(props) => props.theme.berkeleyBlue};
  font-size: 1.25rem;
  margin-bottom: 1rem;
  text-align: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 0.75rem;
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 8px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  color: ${(props) => props.theme.eerieBlack};
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.uclaBlue};
    background: rgba(255, 255, 255, 0.95);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
  
  &::placeholder {
    color: ${(props) => props.theme.eerieBlack};
    opacity: 0.6;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 0.75rem;
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 8px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  color: ${(props) => props.theme.eerieBlack};
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.uclaBlue};
    background: rgba(255, 255, 255, 0.95);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 0.75rem;
  background-color: ${(props) => props.theme.uclaBlue};
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
  &:hover {
    background-color: ${(props) => props.theme.berkeleyBlue};
  }
`;

const PaymentDetailsForm = ({ email, selectedDepartment, onSuccess, setError }) => {
  const [formData, setFormData] = useState({
    transactionNumber: "",
    transactionScreenshot: null,
  });

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Ensures hydration happens only on the client
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, transactionScreenshot: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate file is selected
    if (!formData.transactionScreenshot) {
      setError("Please select a transaction screenshot");
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append("transactionNumber", formData.transactionNumber);
    formDataToSend.append("transactionScreenshot", formData.transactionScreenshot);
    formDataToSend.append("email", email);

    try {
      const res = await fetch("/api/auth/complete-registration", {
        method: "POST",
        body: formDataToSend,
        credentials: "include", // Important: sends cookies with request
      });

      // Try to parse response as JSON
      let data;
      try {
        data = await res.json();
      } catch (parseError) {
        console.error("Failed to parse response:", parseError);
        setError(`Server error (${res.status}). Please try again.`);
        return;
      }

      if (res.status === 200) {
        onSuccess();
      } else {
        // Show the actual error message from the server
        const errorMessage = data.error || data.message || "Payment submission failed";
        console.error("Payment submission error:", errorMessage, "Status:", res.status);
        setError(errorMessage);
      }
    } catch (error) {
      console.error("Payment submission error:", error);
      setError(error.message || "Network error. Please check your connection and try again.");
    }
  };

  // Prevent rendering until it's on the client to avoid SSR mismatch
  if (!isClient) return null;

  return (
    <ThemeProvider theme={theme}>
      <FormContainer suppressHydrationWarning>
        <a
          href="https://clement2004.blob.core.windows.net/techutsav25/Payment_process2025.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none", color: theme.berkeleyBlue, marginBottom: "1rem" }}
        >
          <FiDownload size={24} /> Download Payment Instructions
        </a>
        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <FormTitle>Complete Registration – Payment Details</FormTitle>

          {/* Transaction Number Input */}
          <Input
            name="transactionNumber"
            type="text"
            placeholder="Transaction Number"
            onChange={handleChange}
            required
          />

          {/* File Upload Input */}
          <Input type="file" accept="image/*" onChange={handleFileChange} required />

          {/* Submit Button */}
          <Button type="submit">Submit Payment Details</Button>
        </form>
      </FormContainer>
    </ThemeProvider>
  );
};

export default PaymentDetailsForm;
