import { test } from "node:test";
import assert from "node:assert/strict";
import { contactFormSchema } from "../src/lib/schema.js";
import { buildContactEmail } from "../src/lib/contact-email-message.js";

const valid = { name: " Falak Gala ", email: " HI@example.com ", subject: "A new business website", message: "I would like a website for my independent business." };
test("contact validation trims fields, normalizes email, and rejects injection and excessive input", () => {
  assert.equal(contactFormSchema.parse(valid).email, "hi@example.com");
  for (const data of [{ ...valid, name: " " }, { ...valid, subject: "Subject\r\nBcc: attacker@example.com" }, { ...valid, email: "not-email" }, { ...valid, message: "x".repeat(5001) }]) assert.equal(contactFormSchema.safeParse(data).success, false);
});
test("Gmail uses authenticated sender, reply-to, and plain text for submitted markup", () => {
  const data = contactFormSchema.parse({ ...valid, message: "<img src=x onerror=alert(1)> This must remain plain text." });
  const mail = buildContactEmail(data, "owner@gmail.com");
  assert.equal(mail.from, "owner@gmail.com");
  assert.equal(mail.to, "owner@gmail.com");
  assert.equal(mail.replyTo, "hi@example.com");
  assert.equal(mail.html, undefined);
  assert.ok(mail.text.includes("<img src=x onerror=alert(1)>"));
});

import { authorizedRelay, handleMorrowoodContact } from "../src/lib/morrowood-contact.js";
test("Morrowood relay refuses public/forged requests and requires a strong runtime secret", async () => {
  const token = "test-token-" + "a".repeat(48);
  const unauthenticated = new Request("https://falakgala.dev/internal/morrowood-contact", { method: "POST" });
  assert.equal(authorizedRelay(unauthenticated, token), false);
  assert.equal((await handleMorrowoodContact(unauthenticated, { MORROWOOD_CONTACT_TOKEN: token })).status, 404);
  const authenticated = new Request(unauthenticated, { headers: { authorization: "Bearer " + token, "content-type": "application/json" }, body: "{}" });
  assert.equal(authorizedRelay(authenticated, token), true);
  assert.equal(authorizedRelay(authenticated, "short"), false);
  assert.equal((await handleMorrowoodContact(authenticated, { MORROWOOD_CONTACT_TOKEN: token })).status, 503);
});
