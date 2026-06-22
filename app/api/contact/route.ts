import { NextResponse } from "next/server";
import { Resend } from "resend";

// Simple sliding window rate limiter in memory (resilient to localhost / single server instances)
interface RateLimit {
  count: number;
  resetAt: number;
}

const ipCache = new Map<string, RateLimit>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const limit = 5; // 5 requests
  const windowMs = 60 * 60 * 1000; // 1 hour window

  const record = ipCache.get(ip);
  if (!record) {
    ipCache.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (now > record.resetAt) {
    ipCache.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (record.count >= limit) {
    return true;
  }

  record.count += 1;
  return false;
}

// Simple HTML escaping to prevent XSS and HTML injections
function sanitizeInput(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name: rawName,
      email: rawEmail,
      company: rawCompany,
      message: rawMessage,
      address, // Honeypot field
      formMountedAt // Timestamp from client
    } = body;

    // 1. Honeypot Check
    if (address) {
      return NextResponse.json({ error: "Spam detected." }, { status: 400 });
    }

    // 2. Bot Speed Check (Form submitted too quickly)
    if (formMountedAt) {
      const mountTime = parseInt(formMountedAt, 10);
      if (isNaN(mountTime) || Date.now() - mountTime < 2000) {
        return NextResponse.json({ error: "Spam detected." }, { status: 400 });
      }
    }

    // Trim inputs
    const name = (rawName || "").trim();
    const email = (rawEmail || "").trim();
    const company = (rawCompany || "").trim();
    const message = (rawMessage || "").trim();

    // 3. Rate Limiting Check
    const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "127.0.0.1";
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    // 4. Input Validations
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json({ error: "Name too short" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    if (company.length > 100) {
      return NextResponse.json({ error: "Company name too long" }, { status: 400 });
    }

    if (message.length < 10 || message.length > 1000) {
      return NextResponse.json({ error: "Message too short" }, { status: 400 });
    }

    // 5. Basic Spam Filter for Obvious Content
    const spamKeywords = ["casino", "viagra", "porn", "seo audit", "buy traffic", "bitcoin", "cryptocurrency"];
    const containsSpam = spamKeywords.some((keyword) => message.toLowerCase().includes(keyword));
    const urlCount = (message.match(/https?:\/\/[^\s]+/g) || []).length;

    if (containsSpam || urlCount > 2) {
      return NextResponse.json({ error: "Spam detected." }, { status: 400 });
    }

    // 6. Resend Initialization and Delivery
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey || apiKey === "your_resend_api_key") {
      console.error("Resend API Key is not set or using placeholder.");
      return NextResponse.json({ error: "Email backend is not configured." }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const receiver = process.env.RECEIVER_EMAIL || "zeelsondagar6323@gmail.com";

    // Sanitize user inputs for safe HTML insertion
    const sanitizedName = sanitizeInput(name);
    const sanitizedCompany = company ? sanitizeInput(company) : "Not provided";
    const sanitizedMessage = sanitizeInput(message);

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px; background-color: #fafafa;">
        <h2 style="color: #8b5cf6; border-bottom: 2px solid #8b5cf6; padding-bottom: 10px; margin-top: 0;">New Portfolio Inquiry</h2>
        <table style="width: 100%; margin-top: 15px; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 120px;">Name:</td>
            <td style="padding: 8px 0; color: #333;">${sanitizedName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Email:</td>
            <td style="padding: 8px 0; color: #333;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Company:</td>
            <td style="padding: 8px 0; color: #333;">${sanitizedCompany}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 15px; border-left: 4px solid #3b82f6; background-color: #fff; font-style: italic; border-radius: 0 4px 4px 0;">
          <p style="margin: 0; color: #555; white-space: pre-wrap;">${sanitizedMessage}</p>
        </div>
        <p style="margin-top: 30px; font-size: 11px; color: #888; border-top: 1px solid #eee; padding-top: 10px; text-align: center;">
          This email was sent automatically from your Next.js Portfolio Contact Form.
        </p>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: receiver,
      replyTo: email,
      subject: `New Portfolio Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\n\nMessage:\n${message}`,
      html: emailHtml
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json({ error: error.message || "Failed to dispatch email." }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully."
    });

  } catch (error: any) {
    console.error("Contact API handler error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error." },
      { status: 500 }
    );
  }
}
