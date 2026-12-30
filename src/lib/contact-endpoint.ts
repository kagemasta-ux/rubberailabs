// The contact form's server only runs on Lovable hosting. A copy of the site served from
// anywhere else (GitHub-deployed hosting) posts to the published Lovable app instead.
export const LOVABLE_APP_ORIGIN =
  "https://project--e18e2af0-9477-426b-bab0-03df2cbed32b.lovable.app";

const PATH = "/api/public/contact";

export function contactEndpoint(hostname: string): string {
  const sameOrigin =
    hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".lovable.app");
  return sameOrigin ? PATH : `${LOVABLE_APP_ORIGIN}${PATH}`;
}
