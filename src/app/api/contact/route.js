// /app/api/contact/route.js

export async function POST(request) {
  try {
    const body = await request.json();
    const { user_name, user_email, message } = body;

    // Validate required fields
    if (!user_name || !user_email || !message) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
    }

    // Validate required environment variables
    const apiKey = process.env.BREVO_API_KEY?.trim();
    const senderName = process.env.BREVO_SENDER_NAME?.trim();
    const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim();

    if (!apiKey || !senderEmail || !senderName) {
      return new Response(
        JSON.stringify({ error: "Email service not configured. Please contact administrator." }),
        { status: 500 }
      );
    }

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
          email: senderEmail, // Send to the contact email
        },
      ],
      subject: `Contact Form Message from ${user_name}`,
      htmlContent: `<p><strong>Name:</strong> ${user_name}</p>
                    <p><strong>Email:</strong> ${user_email}</p>
                    <p><strong>Message:</strong><br/> ${message}</p>`,
    };

    // Send the email via Brevo API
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
      return new Response(JSON.stringify({ error: "Failed to send message" }), { status: 500 });
    }

    console.log("Contact email sent successfully:", responseData);
    return new Response(JSON.stringify({ message: "Message sent successfully" }), { status: 200 });
  } catch (error) {
    console.error("Error sending contact message:", error);
    return new Response(JSON.stringify({ error: "Failed to send message" }), { status: 500 });
  }
}
