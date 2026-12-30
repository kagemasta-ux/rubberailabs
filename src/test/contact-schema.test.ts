import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = { email: "kim@example.com", message: "도입 문의드립니다.", privacyConsent: true };

describe("contact form rules", () => {
  it("accepts email, message and consent", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("refuses a submission without privacy consent", () => {
    expect(contactSchema.safeParse({ ...valid, privacyConsent: false }).success).toBe(false);
  });
  it("refuses an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "kim" }).success).toBe(false);
  });
  it("refuses an empty message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "   " }).success).toBe(false);
  });
});
