import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Basic server-side validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Process the contact request (e.g., send an email, save to DB)
    // For now, we'll just log it to the console
    console.log("Contact Form Submission:", {
      name,
      email,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    });

    // In a real application, you would use a service like Resend, Nodemailer, or SendGrid here
    // Example:
    // await resend.emails.send({
    //   from: 'contact@visioninte.com',
    //   to: 'hr@visioninte.com',
    //   subject: `New Contact Form: ${subject}`,
    //   text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    // });

    return NextResponse.json(
      { message: "Your message has been sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
