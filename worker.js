// Cloudflare Worker: relays Yahoo Finance chart requests and adds CORS headers.
// Create a free worker at dash.cloudflare.com, paste this in, deploy, and paste its URL into the hub.
export default {
  async fetch(request) {
    const u = new URL(request.url).searchParams.get("url") || "";
    const cors = { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" };
    if (!u.startsWith("https://query1.finance.yahoo.com/v8/finance/chart/")) {
      return new Response("{}", { status: 400, headers: cors });
    }
    const r = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0" } });
    return new Response(await r.text(), { status: r.status, headers: cors });
  },
};