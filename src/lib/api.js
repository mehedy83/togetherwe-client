import { authClient } from "./auth-client";

// Production: relative URLs go through the Next.js rewrite proxy
// (first-party cookies). Local dev uses the local server directly.
const envUrl = process.env.NEXT_PUBLIC_API_URL;
const API_URL = envUrl && envUrl.includes("localhost") ? envUrl : "";

// Private APIs are protected with JWT validation on the server,
// so attach the BetterAuth JWT as a Bearer token.
const getToken = async () => {
  const { data } = await authClient.token();
  return data?.token;
};

const request = async (path, { method = "GET", body, auth = false } = {}) => {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
};

export const eventApi = {
  getRecent: () => request("/api/events/recent"),
  getUpcoming: () => request("/api/events/upcoming"),
  getById: (id) => request(`/api/events/${id}`),
  create: (event) => request("/api/events", { method: "POST", body: event, auth: true }),
  join: (id) => request(`/api/events/${id}/join`, { method: "POST", auth: true }),
  getJoined: () => request("/api/events/joined", { auth: true }),
  getManage: () => request("/api/events/manage", { auth: true }),
  update: (id, event) =>
    request(`/api/events/${id}`, { method: "PATCH", body: event, auth: true }),
  remove: (id) => request(`/api/events/${id}`, { method: "DELETE", auth: true }),
};

export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Education",
  "Health",
  "Awareness",
  "Other",
];

export const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
