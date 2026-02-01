"use client";

import { useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import SnackbarComponent from "@/components/SnackbarComponent";
import { handleError } from "./errorHelper"; // Import the error helper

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

const StyledInput = styled.input`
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

const StyledSelect = styled.select`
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

  &:disabled {
    background-color: grey;
    cursor: not-allowed;
  }
`;

const BasicDetailsForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    phoneNumber: "",
    collegeName: "",
    department: "",
    password: "",
  });

  const [snackbar, setSnackbar] = useState({ open: false, message: "", messageBack: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent duplicate submissions

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // Try to parse response as JSON
      let data;
      try {
        data = await res.json();
      } catch (parseError) {
        console.error("Failed to parse response:", parseError);
        setSnackbar({ 
          open: true, 
          message: `Server error (${res.status}). Please try again.`, 
          messageBack: "#D32F2F" 
        });
        setIsSubmitting(false);
        return;
      }

      if (res.status === 201) {
        onSuccess(formData.email);
        setSnackbar({ open: true, message: "Registration successful! Check your email for OTP.", messageBack: "#388E3C" });
      } else if (res.status === 200) {
        // User exists but not verified - OTP resent
        onSuccess(formData.email);
        setSnackbar({ open: true, message: data.message || "OTP resent! Check your email.", messageBack: "#388E3C" });
      } else {
        // Error response
        const errorMessage = data.error || data.message || "An error occurred. Please try again.";
        setSnackbar({ open: true, message: errorMessage, messageBack: "#D32F2F" });
      }
    } catch (error) {
      console.error("Signup error:", error);
      setSnackbar({ 
        open: true, 
        message: error.message || "Network error. Please check your connection and try again.", 
        messageBack: "#D32F2F" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <FormContainer>
        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <FormTitle>Techutsav '25 Register</FormTitle>
          <StyledInput name="email" type="email" placeholder="Email" onChange={handleChange} required />
          <StyledInput name="fullName" type="text" placeholder="Full Name" onChange={handleChange} required />
          <StyledInput name="phoneNumber" type="text" placeholder="Phone Number" onChange={handleChange} required />
          <StyledInput name="collegeName" type="text" placeholder="College Name" onChange={handleChange} required />
          <StyledInput name="department" type="text" placeholder="Department" onChange={handleChange} required />
          <StyledInput name="password" type="password" placeholder="Password" onChange={handleChange} required />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Registering..." : "Register"}
          </Button>
        </form>
      </FormContainer>

      {/* Snackbar for Error Messages */}
      <SnackbarComponent
        open={snackbar.open}
        message={snackbar.message}
        messageBack={snackbar.messageBack}
        setOpen={(open) => setSnackbar((prev) => ({ ...prev, open }))}
      />
    </ThemeProvider>
  );
};

export default BasicDetailsForm;
