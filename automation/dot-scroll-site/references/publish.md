# Publication runbook

Do not copy `.git`, `.netlify`, credentials, source archives or site IDs from the template project. New workspaces have their own repository and provider identities. Keep a local ignored `deployment-state.json` after each successful step; re-query provider state before retrying a create operation.

## GitHub

Check `gh auth status` and the selected account. Confirm `<owner>/<slug>` is unused; choose a suffix on conflict. `git init -b main`, add only generated source/config/public assets, commit, then `gh repo create <owner>/<slug> --public --source . --remote origin --push`. Public visibility matches the user's promotional-site workflow; never include private inputs or tokens. Compare `git rev-parse HEAD` to `git ls-remote origin refs/heads/main`. A repository existing is not proof of uploaded contents.

## Netlify

Use the official netlify-deploy skill. Verify login, list projects and use the exact intended team. Create a new site with a unique name. Inspect `netlify sites:create --help` / `netlify api --list` before selecting supported arguments. Save the returned site ID; confirm its name/domain by querying it. Never trust a copied `.netlify/state.json` (the original project once pointed to a different site).

Connect this GitHub repo/main via Netlify's existing GitHub integration (dashboard import flow or supported API) with command `npm run build` and publish directory `dist`. Do not silently leave auto-deploy disconnected. Existing GitHub app access may require a user handoff for a new repository. If connection is temporarily blocked, a direct deploy can supply a preview, but report that continuous deployment remains unfinished.

Prefer one publication path. Wait for the Git-triggered build; use `netlify deploy --prod --dir dist --site <verified-id> --no-build --json` only as a necessary fallback, not concurrently with another publish. Read exit status and deployment state; a CLI warning may coexist with a successful upload, so check the provider. Keep status/output in private temporary files as needed, never print credentials.

## Custom subdomain and TLS

Look up the `enzovilo.site` zone and current records. Choose `<slug>.enzovilo.site` only if no conflicting record/site exists. Add that hostname as a custom production domain on the new Netlify project.

Create only this Cloudflare record using its connector/API or authenticated UI:

```json
{"type":"CNAME","name":"<slug>.enzovilo.site","content":"<verified-site-name>.netlify.app","ttl":1,"proxied":false}
```

The API is `POST /client/v4/zones/{zone_id}/dns_records`; list exact-name records first. Reuse a matching CNAME on retries. Never delete or overwrite a conflicting record; pick another slug. No apex, mail, nameserver or unrelated SSL changes. DNS-only lets Netlify terminate TLS directly. Credentials come from existing secure sessions/env, never the skill or project.

Run Netlify DNS verification and provision the Let's Encrypt certificate if not automatic. Poll with bounded backoff (up to 15 minutes), stop for a concrete CAA/provider/auth failure, and report pending status if propagation exceeds the bound. Verify HTTPS with normal certificate validation, redirects, project hostname, final deployment SHA, HTML bundle and first/middle/last frame hashes against local output. An HTTP URL in a dashboard is not proof TLS failed or succeeded.

## Completion

Check the apex and mail records against the pre-change snapshot. Run `python scripts/verify_release.py --url "https://HOST" --dist "PROJECT/dist"` from this skill's directory to compare the live bundle, manifest and desktop/mobile first/middle/last frames. This does not substitute for browser QA from qa.md. Final evidence includes repo SHA, Netlify deployment ID and ready/published status, matching final assets, valid HTTPS and desktop/mobile QA. Refresh the browser to the final domain and leave it open.
