import nodemailer from "nodemailer";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(100).regex(/^[^\r\n\x00-\x1f\x7f]+$/),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(20).max(5000),
});

export function authorizedRelay(request, token) {
  if (!token || token.length < 32) return false;
  const actual = Buffer.from(request.headers.get("authorization") || "");
  const expected = Buffer.from("Bearer " + token);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// Morrowood invokes this via a service binding. A shared runtime secret also protects
// the same URL on the portfolio's public hostname. Cloudflare SMTP credentials stay in this Worker.
export async function handleMorrowoodContact(request, env) {
  const json = (body, status) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
  if (!authorizedRelay(request, env.MORROWOOD_CONTACT_TOKEN)) return json({ error: "Not found" }, 404);
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (request.headers.get("content-type") !== "application/json") return json({ error: "Expected JSON" }, 415);
  if (!env.MORROWOOD_EMAIL_TOKEN) return json({ error: "Mail unavailable" }, 503);
  let transport;
  try {
    const reader = request.body?.getReader();
    if (!reader) return json({ error: "Missing body" }, 400);
    let raw = "", bytes = 0;
    const decoder = new TextDecoder();
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 24000) { await reader.cancel(); return json({ error: "Body too large" }, 413); }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    let input;
    try { input = JSON.parse(raw); } catch { return json({ error: "Invalid JSON" }, 400); }
    const parsed = schema.safeParse(input);
    if (!parsed.success) return json({ error: "Invalid fields" }, 400);
    const { name, email, message } = parsed.data;
    transport = nodemailer.createTransport({
      host: "smtp.mx.cloudflare.net", port: 465, secure: true,
      auth: { user: "api_token", pass: env.MORROWOOD_EMAIL_TOKEN },
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    });
    const result = await transport.sendMail({
      from: "Morrowood Studio <hi@morrowoodstudio.dev>", to: "hi@morrowoodstudio.dev", replyTo: email,
      subject: "[Morrowood] Project enquiry",
      text: "Name: " + name + "\nEmail: " + email + "\n\n" + message,
    });
    return result.accepted?.length ? json({ success: true }, 200) : json({ error: "Delivery failed" }, 502);
  } catch {
    return json({ error: "Delivery failed" }, 502);
  } finally {
    transport?.close();
  }
}
