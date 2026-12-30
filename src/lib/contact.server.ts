import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import type { ContactInput } from "./contact-schema";

// Stores the enquiry first, then emails the owner, so a failed email never loses it.
export async function saveContact({ email, message, trap }: ContactInput): Promise<boolean> {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin
    .from("contact_submissions")
    .insert({ id, email, message, privacy_consent: true });
  if (error) {
    console.error("contact submission insert failed", error.message);
    return false;
  }
  if (trap) return true; // a bot or a check: stored, not emailed
  try {
    // Emails the project's owner on every run, in the preview too.
    await notifyOwner(
      {
        subject: "러버아이랩스 홈페이지 새 문의",
        text: `보낸 사람: ${email}\n개인정보 수집·이용 동의: 예\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
  } catch (err) {
    console.error("contact owner email failed", err instanceof Error ? err.message : err);
  }
  return true;
}
