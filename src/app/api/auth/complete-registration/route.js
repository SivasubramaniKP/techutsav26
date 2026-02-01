import { connectToDatabase } from "@/lib/mongodb";
import User from "@/lib/models/User";
import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";
import { BlobServiceClient } from "@azure/storage-blob";
import { randomUUID } from "crypto";

export async function POST(request) {
  try {
    // Validate JWT_SECRET is set
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET environment variable is not set");
      return new Response(
        JSON.stringify({ error: "Server configuration error. Please contact administrator." }),
        { 
          status: 500,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    await connectToDatabase();
    
    // Parse FormData
    const formData = await request.formData();
    const transactionNumber = formData.get("transactionNumber");
    const selectedDepartment = formData.get("selectedDepartment"); // Optional - can be set later
    const transactionScreenshot = formData.get("transactionScreenshot"); // File (optional for resubmission)

    // Validate input
    if (!transactionNumber) {
      return new Response(
        JSON.stringify({ error: "Transaction number is required" }), 
        { 
          status: 400,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    // Get auth token from cookies
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token")?.value;
    
    if (!token) {
      console.error("No auth token found in cookies");
      return new Response(
        JSON.stringify({ error: "Unauthorized. Please login again." }), 
        { 
          status: 401,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    // Verify the JWT token
    let decoded;
    try {
      decoded = verify(token, process.env.JWT_SECRET);
    } catch (err) {
      console.error("Token verification failed:", err.message);
      return new Response(
        JSON.stringify({ error: "Invalid or expired token. Please login again." }), 
        { 
          status: 401,
          headers: { "Content-Type": "application/json" }
        }
      );
    }
    const userId = decoded.userId;

    // Retrieve user from DB
    const user = await User.findById(userId);
    if (!user) {
      return new Response(
        JSON.stringify({ error: "User not found" }), 
        { 
          status: 404,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    // Ensure user is verified before submitting payment details
    if (!user.verified) {
      return new Response(
        JSON.stringify({ error: "Please verify your email first before submitting payment details." }), 
        { 
          status: 403,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    // Only check for unique transaction number if it's a new submission (not a resubmission)
    if (!user.paymentRejected && transactionNumber !== user.transactionNumber) {
      const existingTransaction = await User.findOne({ 
        transactionNumber, 
        _id: { $ne: userId } // Exclude current user
      });
      
      if (existingTransaction) {
        return new Response(JSON.stringify({ error: "Transaction Number already used by another account" }), { status: 400 });
      }
    }

    // Setup for transaction screenshot upload (if provided)
    let transactionScreenshotUrl = user.transactionScreenshot;
    
    if (transactionScreenshot) {
      // Ensure the Azure Blob Storage connection string is properly formatted
      const connectionString = process.env.CONNECTIONSTRING?.trim();
      
      if (!connectionString) {
        console.error("CONNECTIONSTRING environment variable is not set");
        return new Response(
          JSON.stringify({ 
            error: "File upload service not configured. Please contact administrator." 
          }), 
          { 
            status: 500,
            headers: { "Content-Type": "application/json" }
          }
        );
      }

      if (!connectionString.startsWith("DefaultEndpointsProtocol")) {
        console.error("Invalid CONNECTIONSTRING format. Should start with 'DefaultEndpointsProtocol'");
        return new Response(
          JSON.stringify({ 
            error: "Invalid Azure Blob Storage configuration. Please check server settings." 
          }), 
          { 
            status: 500,
            headers: { "Content-Type": "application/json" }
          }
        );
      }

      try {
        const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
        const containerClient = blobServiceClient.getContainerClient("techutsav25");

      // Generate a unique filename for the upload
      const fileExtension = transactionScreenshot.name.split(".").pop();
      const blobName = `payments/${randomUUID()}.${fileExtension}`;
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      // Convert file to buffer for upload
      const arrayBuffer = await transactionScreenshot.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

        // Upload file
        await blockBlobClient.uploadData(buffer, {
          blobHTTPHeaders: { blobContentType: transactionScreenshot.type },
        });

        // Construct Azure Blob URL
        transactionScreenshotUrl = blockBlobClient.url;
      } catch (uploadError) {
        console.error("Azure Blob Storage upload error:", uploadError);
        return new Response(
          JSON.stringify({ 
            error: `Failed to upload file: ${uploadError.message || "Upload error"}` 
          }), 
          { 
            status: 500,
            headers: { "Content-Type": "application/json" }
          }
        );
      }
    } else if (!user.transactionScreenshot && !transactionScreenshot) {
      // If this is a new submission (not a resubmission) and no screenshot is provided
      return new Response(JSON.stringify({ error: "Transaction screenshot is required" }), { status: 400 });
    }

    // Update user record
    user.transactionNumber = transactionNumber;
    user.transactionScreenshot = transactionScreenshotUrl;
    // Only update selectedDepartment if provided
    if (selectedDepartment) {
      user.selectedDepartment = selectedDepartment;
    }
    
    // Reset payment rejection status if this is a resubmission
    if (user.paymentRejected) {
      user.paymentRejected = false;
      user.rejectionReason = "";
    }
    
    await user.save();

    return new Response(
      JSON.stringify({ 
        message: "Payment details submitted successfully", 
        user: {
          _id: user._id,
          email: user.email,
          transactionNumber: user.transactionNumber,
          transactionScreenshot: user.transactionScreenshotUrl,
          selectedDepartment: user.selectedDepartment,
          verified: user.verified,
          paid: user.paid,
          paymentRejected: user.paymentRejected
        } 
      }),
      { 
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );
  } catch (error) {
    console.error("Error completing registration:", error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    });
    return new Response(
      JSON.stringify({ error: error.message || "Failed to process payment details" }), 
      { 
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
  
}
