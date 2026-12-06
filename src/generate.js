// grok-adstonix-demo — generate homepage copy for a local service business
// Uses the Grok API (OpenAI-compatible) at https://api.x.ai/v1
// Run: GROK_API_KEY=xai-... node src/generate.js --business "HVAC" --city "Richmond, VA" --service "emergency AC repair"
// Model is configurable: GROK_MODEL=grok-4.7 — check docs.x.ai for the current list.

const apiKey = process.env.GROK_API_KEY;
if (!apiKey) {
  console.error("Set GROK_API_KEY first. Copy .env.example to .env — never commit a real key.");
  process.exit(1);
}

const args = Object.fromEntries(
  process.argv.slice(2).map((a, i, arr) => a.startsWith("--") ? [a.slice(2), arr[i + 1]] : []).filter(Boolean)
);
const business = args.business || "HVAC";
const city = args.city || "Richmond, VA";
const service = args.service || "emergency AC repair";
const model = process.env.GROK_MODEL || "grok-4";

const res = await fetch("https://api.x.ai/v1/chat/completions", {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
  body: JSON.stringify({
    model,
    messages: [
      { role: "system", content: "You write short, direct homepage copy for local service businesses. Return JSON only." },
      { role: "user", content: `Business type: ${business} in ${city}. Service: ${service}. Return JSON with: headline, subhead, bullets (3), cta, seo_title, seo_description. No fluff, no emojis.` },
    ],
    response_format: { type: "json_object" },
  }),
});

if (!res.ok) {
  console.error(`Grok API error ${res.status}:`, await res.text());
  process.exit(1);
}

const data = await res.json();
console.log(data.choices[0].message.content);
