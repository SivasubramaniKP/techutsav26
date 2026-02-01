/*auth/signup/route.js*/

import { connectToDatabase } from "@/lib/mongodb";
import User from "@/lib/models/User";
import jwt from "jsonwebtoken";
import { sendVerificationEmail } from "@/lib/email";
import { serialize } from "cookie";

export async function POST(request) {
  try {
    // Validate JWT_SECRET is set
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET environment variable is not set");
      return new Response(
        JSON.stringify({ error: "Server configuration error. Please contact administrator." }),
        { status: 500 }
      );
    }

    await connectToDatabase();
    const body = await request.json();
    const { email, fullName, phoneNumber, collegeName, department, password, selectedDepartment } = body;

    if (!email || !fullName || !phoneNumber || !collegeName || !department || !password) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }), 
        { 
          status: 400,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    let user = await User.findOne({ email });

    if (user) {
      if (!user.verified) {
        user.fullName = fullName;
        user.phoneNumber = phoneNumber;
        user.collegeName = collegeName;
        user.department = department;
        user.password = password;
        // selectedDepartment will be set during payment step

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.emailOTP = otp;
        user.emailOTPExpires = new Date(Date.now() + 10 * 60 * 1000);
        await user.save();

        try {
          await sendVerificationEmail(email, otp);
        } catch (emailError) {
          console.error("Failed to send verification email:", emailError);
          return new Response(
            JSON.stringify({ error: `Failed to send verification email: ${emailError.message}` }),
            { status: 500 }
          );
        }

        return new Response(
          JSON.stringify({ message: "OTP resent for verification" }), 
          { 
            status: 200,
            headers: { "Content-Type": "application/json" }
          }
        );
      }
      return new Response(
        JSON.stringify({ error: "User already exists and is verified" }), 
        { 
          status: 400,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    user = await User.create({
      email,
      fullName,
      phoneNumber,
      collegeName,
      department,
      password,
      // selectedDepartment will be set during payment step
      paid: false,
      transactionNumber: "",
      transactionScreenshot: "",
      verified: false,
    });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.emailOTP = otp;
    user.emailOTPExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    try {
      await sendVerificationEmail(email, otp);
    } catch (emailError) {
      console.error("Failed to send verification email:", emailError);
      // Delete the user if email sending fails
      await User.findByIdAndDelete(user._id);
      return new Response(
        JSON.stringify({ error: `Failed to send verification email: ${emailError.message}` }),
        { status: 500 }
      );
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    const cookie = serialize("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax", // Use "lax" in development for better compatibility
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return new Response(
      JSON.stringify({
        user: { fullName: user.fullName, email: user.email, verified: user.verified },
        token,
      }),
      { 
        status: 201, 
        headers: { 
          "Set-Cookie": cookie,
          "Content-Type": "application/json"
        } 
      }
    );
  } catch (error) {
    console.error("Registration error:", error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    });

    // Extract Mongoose validation errors
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return new Response(JSON.stringify({ error: errors.join(" | ") }), { 
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // Handle specific error types
    if (error.message && error.message.includes("JWT")) {
      return new Response(
        JSON.stringify({ error: "Server configuration error. Please contact administrator." }), 
        { 
          status: 500,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    return new Response(
      JSON.stringify({ error: error.message || "Registration failed. Please try again." }), 
      { 
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
}
