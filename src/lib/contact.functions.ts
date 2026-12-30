import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { email, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, email, message, privacy_consent: true });
    if (error) {
      console.error("contact submission insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot or a check: stored, not emailed
    // Emails the project's owner on every run, in the preview too.
    await notifyOwner(
      {
        subject: "러버아이랩스 홈페이지 새 문의",
        text: `보낸 사람: ${email}\n개인정보 수집·이용 동의: 예\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true as const };
  });
