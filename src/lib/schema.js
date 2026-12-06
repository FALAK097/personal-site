import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long.").regex(/^[^\r\n\x00-\x1f\x7f]+$/, "Please enter a valid name."),
  email: z.string().trim().max(254, "Email is too long.").email("Please enter a valid email address.").transform(value => value.toLowerCase()),
  subject: z.string().trim().min(10, "Subject must be at least 10 characters long.").max(160, "Keep the subject under 160 characters.").regex(/^[^\r\n\x00-\x1f\x7f]+$/, "Subject must be a single line."),
  message: z.string().trim().min(32, "Message must be at least 32 characters long.").max(5000, "Keep the message under 5,000 characters."),
});
