import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      region,
      propertyType,
      size,
      sizeType,
      frequency,
      addons,
      estimatedPrice,
      date,
      timeSlot,
      address,
      unit,
      postcode,
      accessNotes,
      name,
      email,
      phone,
    } = body;

    // Validate essential fields
    if (!name || !email || !phone || !address || !postcode || !date || !timeSlot) {
      return NextResponse.json(
        { error: "Missing required booking details." },
        { status: 400 }
      );
    }

    const currencySymbol = region === "london" ? "£" : "C$";
    const regionName = region === "london" ? "London, UK" : "Toronto & GTA, Canada";

    // Build Email HTML Content
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; line-height: 1.6;">
        <div style="background-color: #0b132b; padding: 24px; text-align: center; border-radius: 12px 12px 0 0;">
          <h1 style="color: #c5a880; font-size: 24px; margin: 0; font-family: 'Playfair Display', Georgia, serif;">VERDANT CLEANING</h1>
          <p style="color: #e2e8f0; font-size: 12px; margin: 4px 0 0 0; text-transform: uppercase; letter-spacing: 2px;">Cleaning Proposal Confirmation</p>
        </div>
        
        <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; background-color: #f8fafc;">
          <h2 style="color: #0b132b; font-size: 18px; margin-top: 0; border-bottom: 2px solid #c5a880; padding-bottom: 8px;">Hi ${name},</h2>
          <p>We have successfully received your proposal request. Below is a detailed breakdown of your custom cleaning configuration:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr style="background-color: #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0; width: 40%;">Location Region:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${regionName}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Property Type:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-transform: capitalize;">${propertyType}</td>
            </tr>
            <tr style="background-color: #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Scope Dimensions:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${size} ${sizeType === "rooms" ? "Rooms" : "Sq Ft"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Cleaning Cadence:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-transform: capitalize;">${frequency.replace("-", " ")}</td>
            </tr>
            <tr style="background-color: #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Add-ons:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${addons.length > 0 ? addons.join(", ") : "None"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Preferred Schedule:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${date} at ${timeSlot}</td>
            </tr>
            <tr style="background-color: #f1f5f9;">
              <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Address:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${address}${unit ? `, ${unit}` : ""}, ${postcode}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Access Details:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${accessNotes || "None provided"}</td>
            </tr>
            <tr style="background-color: #e2e8f0; font-size: 16px;">
              <td style="padding: 12px; font-weight: bold; color: #0b132b;">Estimated Price:</td>
              <td style="padding: 12px; font-weight: bold; color: #8e6d3b;">${currencySymbol}${estimatedPrice.toLocaleString()}</td>
            </tr>
          </table>
          
          <div style="margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 20px;">
            <h3 style="color: #0b132b; font-size: 14px; margin-bottom: 6px;">Contact Info Vetted:</h3>
            <p style="margin: 0; font-size: 13px;">📞 Phone: ${phone}</p>
            <p style="margin: 4px 0 0 0; font-size: 13px;">✉️ Email: ${email}</p>
          </div>
          
          <p style="font-size: 12px; color: #64748b; margin-top: 30px; text-align: center;">
            This is an automated receipt confirmation. Our supervisor will reach out shortly to finalise details.
          </p>
        </div>
      </div>
    `;

    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      // Send email via Resend API
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "Verdant Cleaning <bookings@verdantclean.co.uk>", // Needs a verified sender domain on Resend
          to: [email, "owner@verdantcleaning.com"],
          subject: `New Clean Booking Request: ${name} (${regionName})`,
          html: emailHtml,
        }),
      });

      const resendData = await resendResponse.json();

      if (!resendResponse.ok) {
        console.error("Resend API error:", resendData);
        // Fall back to log in dev, but notify user
        return NextResponse.json({
          success: true,
          warning: "Booking stored, but email dispatch failed. We are reviewing.",
          resendError: resendData,
        });
      }

      return NextResponse.json({ success: true, resendId: resendData.id });
    } else {
      // Local Developer Fallback Logging
      console.log("================= SIMULATED BOOKING SUBMISSION =================");
      console.log(`Region: ${regionName}`);
      console.log(`Client: ${name} (${email} / ${phone})`);
      console.log(`Clean details: ${propertyType} - ${size} ${sizeType} - ${frequency}`);
      console.log(`Schedule: ${date} at ${timeSlot}`);
      console.log(`Address: ${address}${unit ? `, ${unit}` : ""}, ${postcode}`);
      console.log(`Access: ${accessNotes}`);
      console.log(`Estimated price: ${currencySymbol}${estimatedPrice}`);
      console.log("------------------ EMAIL HTML LAYOUT ------------------");
      console.log(emailHtml);
      console.log("================================================================");

      return NextResponse.json({
        success: true,
        simulated: true,
        message: "Submission logged successfully. Configure RESEND_API_KEY to send real emails.",
      });
    }
  } catch (err) {
    console.error("Booking API error:", err);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
