import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

// In production, talk to auth through this site's own origin
// (next.config rewrites /api/* to the Render server) so the session
// cookie is first-party and Brave/Chrome do not block it.
// Locally, NEXT_PUBLIC_BETTER_AUTH_URL points at the local server.
const envUrl = process.env.NEXT_PUBLIC_BETTER_AUTH_URL;
const baseURL =
  envUrl && envUrl.includes("localhost") ? envUrl : undefined;

export const authClient = createAuthClient({
  baseURL,
  plugins: [jwtClient()],
});

export const { useSession, signIn, signUp, signOut } = authClient;
