import { describe, expect, it } from "vitest";

import { LOVABLE_APP_ORIGIN, contactEndpoint } from "@/lib/contact-endpoint";

describe("contactEndpoint", () => {
  it("posts to the same site on Lovable hosting", () => {
    expect(contactEndpoint("rubberailabs.lovable.app")).toBe("/api/public/contact");
    expect(contactEndpoint("localhost")).toBe("/api/public/contact");
  });

  it("posts to the published Lovable app from any other host", () => {
    expect(contactEndpoint("rubberailabs.com")).toBe(`${LOVABLE_APP_ORIGIN}/api/public/contact`);
    expect(contactEndpoint("someone.github.io")).toBe(`${LOVABLE_APP_ORIGIN}/api/public/contact`);
  });
});
