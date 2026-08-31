import { get } from "@vercel/edge-config";

export const config = { runtime: "edge" };

export default async function handler() {
  const target = await get("slidoTarget");

  if (!target) {
    return new Response("No event URL is currently set.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store",
    },
  });
}
