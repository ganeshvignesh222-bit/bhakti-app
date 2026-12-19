AI SETUP (optional, needs internet; the app still works offline without it)
1. IMPORTANT: your API key was shared in a chat. Treat it as leaked: delete it in your AIMLAPI dashboard and create a new one.
2. Never put the key inside index.html / config.js (the repo is public, anyone could steal it).
3. Free Cloudflare account > Workers & Pages > Create Worker > paste worker.js > Deploy.
4. Worker > Settings > Variables and Secrets: add secret AIML_KEY = your NEW key.
   Optional: ALLOWED_ORIGIN = https://ganeshvignesh222-bit.github.io  (stops other sites using your key)
5. Copy the worker URL into config.js (window.AI_PROXY="..."), then git add/commit/push.
