export async function sendVerificationEmail(email, otp) {
  // Validate required environment variables
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const senderName = process.env.BREVO_SENDER_NAME?.trim();
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim();

  if (!apiKey) {
    throw new Error("Missing required environment variable: BREVO_API_KEY");
  }
  if (!senderEmail) {
    throw new Error("Missing required environment variable: BREVO_SENDER_EMAIL");
  }
  if (!senderName) {
    throw new Error("Missing required environment variable: BREVO_SENDER_NAME");
  }

  // Log configuration (safely) for debugging
  console.log("Brevo API Configuration loaded:", {
    apiKey: apiKey ? `${apiKey.substring(0, 10)}... (${apiKey.length} chars)` : "missing",
    senderName: senderName,
    senderEmail: senderEmail,
  });

  // Brevo API endpoint
  const apiUrl = "https://api.brevo.com/v3/smtp/email";

  // Email payload for Brevo API
  const emailData = {
    sender: {
      name: senderName,
      email: senderEmail,
    },
    to: [
      {
        email: email,
      },
    ],
    subject: "Verify your email for Techutsav",
    htmlContent: `<p>Your OTP for email verification is: <strong>${otp}</strong></p>`,
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(emailData),
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Brevo API error:", {
        status: response.status,
        statusText: response.statusText,
        error: responseData,
      });

      let errorMessage = "Failed to send email. ";
      if (response.status === 401) {
        errorMessage += "Invalid API key. Please check your BREVO_API_KEY.";
      } else if (response.status === 400) {
        errorMessage += `Invalid request: ${responseData.message || JSON.stringify(responseData)}`;
      } else if (response.status === 403) {
        errorMessage += "API key doesn't have permission to send emails. Please check your Brevo account settings.";
      } else {
        errorMessage += `Error: ${responseData.message || response.statusText}`;
      }

      throw new Error(errorMessage);
    }

    console.log("Verification email sent successfully:", responseData);
    return responseData;
  } catch (error) {
    console.error("Error sending verification email:", error);
    
    // If it's already our custom error, throw it as is
    if (error.message.startsWith("Failed to send email")) {
      throw error;
    }
    
    // Otherwise, wrap it
    throw new Error(`Failed to send email: ${error.message}`);
  }
}
