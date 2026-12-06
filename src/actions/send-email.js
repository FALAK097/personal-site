"use server";

import nodemailer from "nodemailer";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { incrementRateLimit } from "@/lib/site-data-store";
import { contactFormSchema } from "@/lib/schema";
import { buildContactEmail } from "@/lib/contact-email-message";

export async function sendContactEmail(formData) {
  if (!(formData instanceof FormData)) return { success: false, error: "Invalid input" };
  const parsed = contactFormSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { success: false, error: "Please check the form fields." };

  try {
    const requestHeaders = await headers();
    const ip = requestHeaders.get("cf-connecting-ip");
    if (!ip || !process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      return { success: false, error: "Contact is temporarily unavailable. Please email hi@falakgala.dev." };
    }
    const key = value => createHash("sha256").update(value).digest("hex");
    const ipAttempts = await incrementRateLimit("rate_limit:contact:ip:" + key(ip), 900);
    if (ipAttempts > 5) return { success: false, error: "Too many requests. Please try again later." };
    const emailAttempts = await incrementRateLimit("rate_limit:contact:email:" + key(parsed.data.email), 60);
    if (emailAttempts > 3) return { success: false, error: "Too many requests. Please try again later." };

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    await transporter.sendMail(buildContactEmail(parsed.data, process.env.GMAIL_USER));
    return { success: true };
  } catch {
    return { success: false, error: "Message could not be sent. Please try again or email hi@falakgala.dev." };
  }
}
