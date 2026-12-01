# Mobile Guard Pakistan V2.0 — BY: XYOUNASX
Unofficial client-side mobile web app. No backend, API key, analytics or live PTA lookup. Never store IMEI or SMS in this repository.

## Netlify deployment
1. Create a new PRIVATE GitHub repository named `mobile-guard-pk` (initialize with README).
2. Upload the project files to the repository root; commit to `main`.
3. In Netlify, select Add new project > Import an existing project > GitHub. Authorize access to this repository. Select `mobile-guard-pk` and branch `main`.
4. The provided `netlify.toml` publishes the repository root; no build command or environment variables are required. Deploy. Netlify supplies the live URL.
5. Alternatively, extract the ZIP and upload the release folder at https://app.netlify.com/drop (manual deploy, not connected to GitHub).

A private repository does not automatically make a deployed site private. Configure Netlify access protection separately if required.

## Deploy
Upload the contents of this folder (index.html, manifest.json, sw.js and icons) to a GitHub repository root and enable Settings > Pages > Deploy from a branch > main / root, or upload to any HTTPS static host. Open the resulting URL; on iPhone Safari use Share > Add to Home Screen, on Android Chrome use Install app / Add to Home screen. Offline support begins after the first successful HTTPS visit and service worker caching. Official links and SMS need external connectivity. A local HTML file supports core calculations but local storage, SMS and file downloads depend on browser support. 

## Rules and limitations
- IMEI checksum validation is not official approval. Send each IMEI separately to 8484; paste the official response. Rule-based text interpretation is fallible and does not authenticate messages.
- 60 days applies only if the official message permits it. Use first activation date. 120 days requires approved temporary registration, eligible visitor, one handset and relevant SIM conditions; use arrival date. Dates are estimates in Pakistan time. No automatic access to first activation or blocking dates.
- Calendar reminders require importing the downloaded ICS and enabling calendar alerts. Not push notifications.
- No live tax database, automated hardware diagnostics or screenshot OCR. Use official PSID and enter the confirmed tax; the checklist is manual. Phone OCR can extract screenshot text.
- Local storage contains saved name/date/mode and language preference. IMEI and SMS are not persisted by app code. SMS handoff goes to the phone messaging app when requested. No government affiliation.

Official references (checked 2026-12-01):
https://fbr.gov.pk
https://pta.gov.pk
https://fbr.gov.pk
https://pta.gov.pk

V2 includes a privacy/data reset control, install guidance, SMS report copying, safer date validation, and deployment configuration.


## V2.1 — 2026-12-01
Added after-120-day guidance, dated third-party iPhone 15 family tax estimates, arrival-date eligibility warning and PSID instructions. Estimates are not official and do not guarantee passport eligibility. Commercial used-device valuations may not apply to personal baggage. Other models require official PSID confirmation.

## V2.2
Separate new/used comparison for the iPhone 15 family, official WeBOC/PSW lookup links, official valuation documents and manually entered PSID amount. Government lookup is external and no live tax API is available. Third-party estimates are conditional and use different assumptions.

## V3.0 — 1 Dec 2026
896 catalog records (39 new Apple valuation variants, 62 used commercial valuations, 323 historical 2023 valuations, 472 model-only names). Brand and keyword search, separate new/used USD values, editable exchange-rate assumption, estimated passport/CNIC filer/non-filer amounts, official source links and PSID workflow. Historical and commercial figures are not guaranteed personal assessments. Model-only entries deliberately have no invented price. Estimates use published third-party FY 2026-27 slab assumptions, not an official API; actual PSID may differ. Full official PDFs and third-party extended lookup are linked. Browser and Netlify deployment remain to be checked.

## V4.0 — 2026-12-01
Preserves 896 catalog records. Adds paginated search, type filter, same-model matching, additional charge scenarios, local dual IMEI validation, screenshot preview and native browser OCR where supported, PSID validity estimate, screen and speaker tests, connectivity information, bilingual guide, export and print. No universal OCR, official live tax API, or direct hardware diagnostics. 14 core/data/static checks passed in-session, including full JS syntax. Run node test.cjs for syntax validation. Browser/device and Netlify tests not performed.

## V4 deployment cache correction
Network-first HTML and service worker updates bypass HTTP cache; only validated V4 HTML is cached for offline use. /version.json exposes the deployed build. Netlify must publish the main branch for these changes to take effect.

## Cloudflare Workers static hosting
Project: mobile-guard-pk; production branch: main; root: repository root. Build command: node build-cloudflare.cjs. Deploy command: npx wrangler deploy. The build copies only the six public assets into dist. Netlify remains supported independently.

## V5.0 — Phone Inspection Lab
Fourteen manually rated checks: hardware consistency, display colors, touch grid, multi-touch, stereo, call earpiece, microphone, front/rear camera, torch, vibration, tilt, charging and download/HTTP latency. Hardware signals never prove authenticity. Media requests need secure context, permission and supported APIs; earpiece is manual, iOS may not expose battery/vibration/torch, and denied/unsupported tests are not automatic failures. All media stays local; tracks and listeners stop when leaving the lab or page. Report is a self-reported PNG, not a PTA or authenticity certificate. Coverage and score are separate. Build produces a random 1 MiB speed payload (not cached offline) and copies Cloudflare/Netlify headers. Run node test.cjs then node build-cloudflare.cjs. Cloudflare auto deploy uses existing command. Netlify build configuration uses same dist folder. Catalog unchanged; existing PTA calculations are estimates.

## V5.0 link maintenance (5.0-r2)
Government service links open official homepages: https://pta.gov.pk, https://fbr.gov.pk, https://weboc.gov.pk and https://psw.gov.pk. Find the relevant service there; FBR ruling numbers remain visible for reference. Urdu and English fallback instructions distinguish USSD permanent registration from temporary approval. Third-party sources remain unofficial. External uptime is outside the app's control; PTA and WeBOC timed out during remote verification. All HTML external links use noopener noreferrer. Inspection Lab and catalog unchanged.

## V6.0 — safer buying, sharing and PWA installation
Six interactive manual CPID/Patch risk checks (IMEI/official records, receipts, banking apps, Samsung Knox, updates, reset/account locks); indicators only, not an automatic detector. Do not enter banking credentials on a seller's phone or reset without owner consent and backup. Five curated model shortcuts (not live trend rankings). WhatsApp text shares for tax estimates, entered purchase totals and inspection reports; no automatic sending or attached PNG via wa.me. Existing native PNG share/download remains. PWA install uses saved beforeinstallprompt where offered and two-step Safari guide otherwise. Bilingual OpenGraph metadata uses existing brand icon. No new data tracking or backend. Sources: Samsung Knox official FAQ (https://docs.samsungknox.com/admin/knox-platform-for-enterprise/faq/), MDN PWA install guide (https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable), and PTA official homepage https://pta.gov.pk. Government button destinations unchanged. New assets included in build and offline cache. Run node test.cjs and node build-cloudflare.cjs.

## V7.0 — Complete Buyer & Overseas Edition
Automatic Non-PTA + tax vs approved price comparison. Five display currencies with editable illustrative PKR-per-unit rates (not live); structured estimates plus user-entered PSID. Four-step emergency guide with dial links and PTA, CPLC, direct Android/iCloud recovery links; no automated blocking or erasure. Speech reads decoded explanation using matching local voice, with written fallback. All previous features retained. Sources: https://jazz.com.pk/faqs/ ; https://www.zong.com.pk/contact-us/ ; https://www.ufone.com/customer-care/ ; https://www.cplc.org.pk/i-want-to-report-my-mobile-phone-lost-snatched-stolen/ ; https://support.google.com/accounts/answer/6160491 ; https://support.apple.com/en-us/101593 ; https://faq.whatsapp.com/1197347060992858/ . Run node test.cjs and node build-cloudflare.cjs.

## V7.0 R2 — Main page and navigation polish
Nine balanced quick-jump tiles including CPID fraud checklist; compact hero with existing install control and trust summary; automatic hero tax search after a short typing pause or explicit submit; native Web Share with WhatsApp fallback; scroll-to-top control and reduced-motion-aware navigation. The existing V7 calculator, diagnostics, risk, sharing and emergency modules are unchanged. Search delegates to the existing model input handler; changed search clears stale estimate inputs consistently with existing quick-pick behavior. Offline cache and build include the two new UI assets. No external dependency or new data collection.

## V7.0 R3 — PWA and Android release preparation
Root-scoped manifest and service worker, four PNG icon entries (separate any/maskable sizes), public Urdu/English privacy policy at /privacy/, and HTTPS Digital Asset Links file at /.well-known/assetlinks.json. The build validates decoded PNGs, safe-zone pixels, offline asset coverage, privacy links and association schema. No existing feature module or catalog is modified.

### Android / Play release
- Use the production origin https://mobile-guard-pk.2gw89nrsv7.workers.dev/ in PWABuilder. Run its live checks after deployment; the web repository is not an Android App Bundle.
- Package the TWA with the actual Android package ID and target Android 16 / API 36 or higher as required for new phone apps as of December 2026. Verify the current Play requirements before submission.
- The default assetlinks.json is an empty valid statement list. It authorizes no Android app. Obtain the actual **Play App Signing** certificate fingerprint from Play Console (App integrity), not just the upload key. Run `node set-assetlinks.cjs "$PACKAGE_ID" "$PLAY_APP_SIGNING_SHA256"` with the real values. Additional real fingerprints may be supplied as arguments for separately signed test builds. Commit the generated JSON and deploy. Run `node pwa-audit.cjs --play` to reject an unassociated release. Never publish dummy fingerprints or private signing keys.
- Verify the live assetlinks URL returns HTTPS 200 and application/json without redirects; confirm TWA association using a signed build. Check privacy policy URL is publicly accessible.
- Use https://mobile-guard-pk.2gw89nrsv7.workers.dev/privacy/ as the store Privacy Policy URL. Provide the actual developer support email/contact in Play Console and make it available to privacy inquiries; no verified public email has been supplied. Review Data safety for the packaged app, hosting, permissions and external services; do not claim no data collection solely from web code. List independent/non-government status and official sources (https://pta.gov.pk and https://fbr.gov.pk) in the store description.
- Review signed Android bundle, Play target API, app content/permissions, store assets, testing and developer account requirements in Play Console. These cannot be verified from a web repo alone.
- Run `node test.cjs` and `node build-cloudflare.cjs`. `node pwa-audit.cjs` audits web readiness; the strict Play gate requires real association data.
Official references: https://developer.chrome.com/docs/android/trusted-web-activity/quick-start ; https://developer.android.com/training/app-links/configure-assetlinks ; https://support.google.com/googleplay/android-developer/answer/10144311 ; https://support.google.com/googleplay/android-developer/answer/11926878 ; https://support.google.com/googleplay/android-developer/answer/9514050 .

## V8.0 — Premium Pro & Dark Mode
Compact four-control header, integrated hero search, footer disclaimer and connection status, subtle emergency strip, nine consistent SVG quick-jump tiles. Semantic theme tokens extend to all tools and privacy page. Theme follows the device until explicitly overridden; preference is stored locally and can be reset to system in the footer or through local data deletion. Existing calculation modules, external URLs, catalog and PWA association are unchanged. New CSS and theme script are precached. Run node test.cjs and node build-cloudflare.cjs.

## V8.0 R2 — mobile navigation, receipt and SEO
Four mobile-only bottom tabs use existing navigation, safe-area padding and semantic theme colors. Optional bilingual PNG receipt is generated in memory with Canvas, no persistent storage or server transmission; exported image contains entered names and is not proof of ownership or payment. Visible footer FAQ and matching SoftwareApplication/FAQPage JSON-LD describe the unofficial tools, without fabricated ratings. Google rich-result eligibility is not guaranteed. New assets included in offline cache. Run node test.cjs and node build-cloudflare.cjs.
