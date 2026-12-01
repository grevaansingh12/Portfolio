# Security

## Reporting a vulnerability

Please report security issues privately, not in a public issue: use **Report a vulnerability** on this repository's Security tab, or email singhgrevaan@yahoo.com with "Security" in the subject. Include the URL, steps to reproduce and what you expected to happen. I aim to reply within 5 business days.

In scope: the code in this repository and the site it deploys to GitHub Pages. Out of scope: GitHub's own platform, denial of service by flooding, and reports from automated scanners with no demonstrated impact.

## How the portfolio is hardened

**Content.** No forms, logins or user input are stored or sent anywhere. Links that open a new tab use `rel="noopener"`. Images have no EXIF or GPS metadata, and the résumé PDF contains no scripts, attachments or form fields, only standard Word metadata (title, author and creation date). Internal image-provenance notes are kept out of the published `public/` folder.

**3D badge.** Physics run in WebAssembly, so the policy allows `'wasm-unsafe-eval'` (WebAssembly compilation only, not JavaScript `eval`). The 3D lighting is built locally, so no remote textures or HDR files are fetched.

**Dependencies.** A critical advisory in a transitive build-time package (`cross-spawn`, GHSA-ghv9-86vm-4v8m) was patched through the lockfile.

**Content Security Policy.** Set in `index.html`: `default-src 'none'` with only the sources the page needs, no inline or third-party scripts, `object-src`, `frame-src`, `base-uri` and `form-action` all locked down, and Trusted Types enforced (`require-trusted-types-for 'script'`) so DOM-injection sinks like `innerHTML` can't be fed a string.

**Clickjacking.** GitHub Pages can't send `X-Frame-Options` or a `frame-ancestors` header, and `frame-ancestors` is ignored in a meta tag, so the page refuses to render inside another site's frame and shows a link to open it in its own tab instead.

**Supply chain.** GitHub Actions are pinned to full commit SHAs; the workflow starts with no token permissions and grants each job only what it needs; checkout doesn't keep the token; `npm ci --ignore-scripts` installs exactly the lockfile without running install scripts; `npm audit signatures` verifies package signatures; and the deploy fails on any high or critical advisory in shipped dependencies. Dependabot opens weekly update PRs for npm packages and the pinned actions.

**No secrets, no server.** The site is static: no backend, no API keys, no cookies, no analytics or third-party requests.

## Known limits

- GitHub Pages controls the response headers, so policies that only work as headers (`frame-ancestors`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) can't be set. Moving to a host with header control (for example Cloudflare Pages or Netlify) would allow them.
- `style-src` allows only same-origin stylesheets; styles that libraries set from script go through the CSSOM, which CSP does not restrict.
