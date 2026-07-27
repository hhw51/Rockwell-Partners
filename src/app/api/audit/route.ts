import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Strict TypeScript schema validation
interface AuditPayload {
  platform: "zillow" | "airbnb" | "both";
  timeDrain: string[];
  leadLeakage: string[];
  volume: string;
  software: string;
  name: string;
  email: string;
  phone: string;
  website: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: AuditPayload = await req.json();

    // Field-level validation check
    const { platform, timeDrain, leadLeakage, name, email, phone, volume, software, website } = body;

    if (!platform || !name || !email || !phone || !volume) {
      return NextResponse.json(
        { error: "Required fields are missing." },
        { status: 400 }
      );
    }

    if (!timeDrain || timeDrain.length === 0 || !leadLeakage || leadLeakage.length === 0) {
      return NextResponse.json(
        { error: "Diagnostic survey choices are missing." },
        { status: 400 }
      );
    }

    // SMTP configuration relay setup
    const transporter = nodemailer.createTransport({
      host: process.env.BREVO_SMTP_SERVER,
      port: parseInt(process.env.BREVO_SMTP_PORT || "587"),
      secure: false, // STARTTLS
      auth: {
        user: process.env.BREVO_SMTP_LOGIN,
        pass: process.env.BREVO_SMTP_PASSWORD,
      },
    });

    // Compile text-dense email layout
    const textEmail = `
NEW LEAD LEAKAGE & OPERATIONS AUDIT REQUEST
============================================

CLIENT IDENTITY:
- Client Name: ${name}
- Work Email: ${email}
- Contact Phone: ${phone}
- Platform Role: ${platform.toUpperCase()}
- Active Leads / Inventory Volume: ${volume}
- Existing Database/PMS Software: ${software || "None specified"}
- Website/Profile URL: ${website || "None specified"}

DISCOVERY SURVEY ANSWERS:
1. What is the biggest time drain in your business right now?
${timeDrain.map((item) => `   - ${item}`).join("\n")}

2. Where do leads or tasks usually slip through?
${leadLeakage.map((item) => `   - ${item}`).join("\n")}

============================================
Rockwell Partners LLC • Operations Queue Dispatch
`;

    const mailOptions = {
      from: `"Rockwell Audit Desk" <${process.env.BREVO_SENDER_EMAIL}>`,
      to: "hello@rockwellprop.com",
      replyTo: email, // Lets you click "Reply" to answer the lead directly
      subject: `Audit Request: ${name} (${platform.toUpperCase()})`,
      text: textEmail,
    };

    // Relay notification via Brevo SMTP server
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("Audit API handler error:", error);
    return NextResponse.json(
      { error: "Relay failed: " + (error.message || "Unknown error") },
      { status: 500 }
    );
  }
}
