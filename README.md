# grok-adstonix-demo

A tiny Grok API demo for Adstonix — AI Product Design & Strategy.

Give it a local business (type + city + one service), and it returns a homepage outline + service copy, using the Grok API.

Built for the Grok for Builders application. No key is committed. You need a Grok / xAI API key to run it — that is what Grok Ultra includes.

## Run it

```bash
npm install
cp .env.example .env
# put your key in .env — GROK_API_KEY=xai-...

node src/generate.js --business "HVAC" --city "Richmond, VA" --service "emergency AC repair"
```

Example output is in `example-output.md`.

## How it works

- OpenAI-compatible client, pointed at `https://api.x.ai/v1`
- Model is configurable with `GROK_MODEL` (default `grok-4` — check docs.x.ai for the current model list)
- One chat-completion call, JSON output: headline, subhead, 3 service bullets, booking CTA, SEO title + description

## Files

- `src/generate.js` — the demo, ~60 lines
- `.env.example` — copy to `.env`, never commit a real key
- `example-output.md` — sample output for an HVAC business in Richmond, VA

## Adstonix

Live work: https://adstonix.com / https://adstonix.com/work
Michael C — X @AvaxArrogant — GitHub AvaxArrogant
