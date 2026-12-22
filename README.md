# F.E.A.R.

**Forcefully Eliminating Advertising Redirects**

Open-source userscript that skips wait pages, countdowns, and ad redirects on common link shorteners. Current version: **V3.6**

> Not a universal one-click button for the entire internet. It is a browser userscript with per-site handlers and client-side bypasses where they apply.

---

## What it does

When you open a supported shortener, F.E.A.R. tries to resolve the final destination without making you sit through the full ads / timer / “unlock” flow.

- Per-domain handlers (`@match` in the userscript)
- **Client-side** bypasses for Work.ink and LootLabs (requests leave from your browser; useful against IP checks)
- `SecureMode` to reduce how noisy the bypass looks
- Optional / patchable UI on Work.ink (`Patch_UI_Detections`)

---

## Supported sites

| Service | Notes |
| --- | --- |
| **Linkvertise** | `linkvertise.com` |
| **Work.ink** | Client-side |
| **AdMaven** | Client-side *`all the /s? domains match`* |
| **LootLabs** | Client-side — `lootlabs.gg`, `loot-link.com`, `loot-links.com`, `lootdest.com`, `lootdest.org`, `lootlinks.com` |
| **Cuty.io** | `cuty.io`, `cety.app`, `cuttty.com` |
| **Lockr.so** | `lockr.so`, `lockr.net`|

The real `@match` list lives in the header of [`F.E.A.R.user.js`](./F.E.A.R.user.js). If a domain is not listed there, the script will not run.

---

## Requirements

1. A userscript manager:
   - [Violentmonkey](https://violentmonkey.github.io/) | VIOLENTMONKEY IS RECOMMENDED!
2. A desktop browser. This is not a native app or a packed extension.

---

## Install

1. Install Violentmonkey.
2. Open [`F.E.A.R.user.js`](https://github.com/TheNotoriousAJYates/MCB_F.E.A.R/blob/main/F.E.A.R.user.js).
3. Click **Raw** and accept the install prompt.
4. Reload the shortener tab.

---

## Usage

1. Open a link from a site in the table.
2. The script starts at `document-start`.
3. Wait for `CONFIG.wait` (default 5s; `SecureMode` makes the flow more conservative).
4. If the destination resolves, you get redirected. If not, check the console (F12) and open an issue with a sample URL.

---

## Config

At the top of `F.E.A.R.user.js`:

```js
const CONFIG = {
  wait: 5,                    // initial delay (seconds)
  interval: 500,              // result polling (raise to 1000–2000 if the page lags)
  SecureMode: true,           // slower, less noisy
  Patch_UI_Detections: false, // true = hide detectable UI on Work.ink
  REFParamtr: "FEAR_IDENTIFIER",
  RUN_IN_VMS: false,          // leave off unless you know what it does
  LootLabs: true,             // LootLabs client-side bypass
  WorkInk: true,              // Work.ink client-side bypass
};
```

Do not touch `UVersion` or `CS_Workink_HST` unless you are patching the backend.

Extra files in the repo:

- `FEAR_Lootlabs_Unminified_source.js`
- `FEAR_Workink_Unminified_source.js`

Useful if you want to read / audit the client-side parts without the minified bundle.

---

## Limitations

- Shorteners change JS, tokens, and checks often. A handler can break overnight.
- It does not skip interactive CAPTCHAs, logins, or real paywalls.
- `SecureMode` is not invisibility. It is a speed vs. detection tradeoff.
- Third-party code + `unsafeWindow` + `GM_xmlhttpRequest`: review it before installing if you care about attack surface.

---

## Support

- Just send a message in our Discord : [trw.lat/ds](https://trw.lat/ds)

When reporting a broken site, include **a test link**, not just the domain.

---

## License

MIT - see the userscript header (`@license MIT`)

idrc, skid if it you want

---

## Disclaimer

i'm not a slave, if i want to update it i will do it when i want to 
