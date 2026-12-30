import { createFileRoute } from "@tanstack/react-router";

import { contactSchema } from "@/lib/contact-schema";

// The contact form posts here from any host the site is deployed to (the GitHub-hosted copy
// included), so the route is public and answers cross-origin requests. It only accepts a
// validated enquiry and returns nothing but ok/not ok.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: cors }),
      POST: async ({ request }) => {
        const raw = await request.text();
        if (raw.length > 10_000) {
          return Response.json({ ok: false }, { status: 413, headers: cors });
        }
        let body: unknown;
        try {
          body = JSON.parse(raw);
        } catch {
          return Response.json({ ok: false }, { status: 400, headers: cors });
        }
        const parsed = contactSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json({ ok: false }, { status: 400, headers: cors });
        }
        const { saveContact } = await import("@/lib/contact.server");
        const ok = await saveContact(parsed.data);
        return Response.json({ ok }, { status: ok ? 200 : 500, headers: cors });
      },
    },
  },
});
