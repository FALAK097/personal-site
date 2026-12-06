// Keep the authenticated sender fixed. Submitted content is plain text, never HTML.
export function buildContactEmail({ name, email, subject, message }, mailbox) {
  return {
    from: mailbox,
    to: mailbox,
    replyTo: email,
    subject: "[Portfolio] " + subject,
    text: "Name: " + name + "\nEmail: " + email + "\n\n" + message,
  };
}
