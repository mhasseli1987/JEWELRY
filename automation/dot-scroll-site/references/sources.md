# Sources reviewed 2026-12-05

- Source template: NAIADE commit cb13198, adapted locally for reusable business content and bounded frame caching. No customer frames or credentials are bundled.
- Netlify deployment: https://github.com/openai/skills/tree/main/skills/.curated/netlify-deploy — official OpenAI skill selected over third-party wrappers. https://skills.sh/openai/skills/netlify-deploy displayed Gen Agent Trust Hub, Socket and Snyk Pass at review time. Audit signals are not a guarantee; respect runtime permission policy over its sandbox examples.
- DNS API: https://developers.cloudflare.com/api/resources/dns/subresources/records/methods/create/
- Local implementation validates assets and builds; live provider creation is intentionally performed only when this workflow is invoked for a new site.
