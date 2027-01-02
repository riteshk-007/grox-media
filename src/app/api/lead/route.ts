import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  buildConsentProof,
  escapeHtml,
  guardSubmission,
  logMailError,
  singleLine,
} from "@/lib/formGuard";
import { LEAD_CITIES, indianMobile } from "@/lib/lead";

const transporter = nodemailer.createTransport({
  host: process.env.NEXT_PUBLIC_SMTP_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.NEXT_PUBLIC_SMTP_USER,
    pass: process.env.NEXT_PUBLIC_SMTP_PASSWORD,
  },
});

/** Leads from the Delhi and Gurgaon landing pages. Same-origin only, so no CORS headers. */
export async function POST(request: NextRequest) {
  const guard = await guardSubmission(
    request,
    { page: 20, project: 100 },
    { emailAndMessageOptional: true }
  );
  if (!guard.ok) {
    return NextResponse.json({ error: guard.error }, { status: guard.status });
  }

  const { name, email, message, extras, consent } = guard.data;
  const phone = indianMobile(guard.data.mobileNumber);
  if (!phone) {
    return NextResponse.json(
      { error: "Please enter a valid 10-digit mobile number." },
      { status: 400 }
    );
  }
  if (!LEAD_CITIES.some((city) => city === extras.page)) {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const rows = [
    ["Page", extras.page],
    ["Name", name],
    ["Phone", `+91 ${phone}`],
    ["Email", email || "Not given"],
    ["Message", message || "Not given"],
    ...(extras.project ? [["Wants a website like", extras.project]] : []),
  ]
    .map(
      ([label, value]) =>
        `<p><strong style="color:#002D91">${label}</strong><br/>${escapeHtml(value).replace(/\n/g, "<br/>")}</p>`
    )
    .join("");

  try {
    await transporter.sendMail({
      from: `"Grox Media" <${process.env.NEXT_PUBLIC_FROM_EMAIL}>`,
      to: process.env.NEXT_PUBLIC_TO_EMAIL?.split(",") ?? [],
      subject: `New Website Lead (${extras.page}): ${singleLine(name)} | ${phone}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;color:#333"><h2>New Website Lead: ${extras.page}</h2>${rows}${buildConsentProof(consent)}</div>`,
      replyTo: email || undefined,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    logMailError(error);
    return NextResponse.json(
      { error: "We could not send your enquiry. Please try again, or call us on +91 92668 06477." },
      { status: 500 }
    );
  }
}
