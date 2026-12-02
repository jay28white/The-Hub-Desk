// Cloudflare Worker: relays Yahoo Finance chart requests and adds CORS headers.
// Create a free worker at dash.cloudflare.com, paste this in, deploy, and paste its URL into the hub.
export default {
  async fetch(request) {
    const cors = { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" };
    const u = new URL(request.url).searchParams.get("url") || "";
    if (!/^https:\/\/query[12]\.finance\.yahoo\.com\/v8\/finance\/chart\//.test(u)) {
      return new Response("{}", { status: 400, headers: cors });
    }
    const hdr = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
      "Accept": "application/json,text/plain,*/*",
      "Accept-Language": "en-US,en;q=0.9",
    };
    let r = await fetch(u, { headers: hdr });
    if (!r.ok) {
      const alt = u.replace("query1.", "query2.");
      if (alt !== u) { const r2 = await fetch(alt, { headers: hdr }); if (r2.ok) r = r2; }
    }
    return new Response(await r.text(), { status: r.status, headers: cors });
  },
};
