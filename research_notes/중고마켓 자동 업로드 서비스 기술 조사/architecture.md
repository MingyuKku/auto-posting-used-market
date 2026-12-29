# Technical building blocks and architecture: photo/notes to secondhand-marketplace listing (당근, 번개장터, 후르츠패밀리)

Research date: 2026-12-29. Confidence tag: **(excerpt)** = taken from a search-result summary, page itself not opened. Claims without the tag come from a fetched page or the GitHub API.

## Q1. Photo-to-listing pipeline: models, structured output, image processing, pricing data, cost per listing

### Takeaway
One multimodal call with JSON-schema output can turn photos plus notes into a canonical listing for about $0.002 to $0.07 in model fees. The hard parts are not the LLM: they are price comparables (no open data access found) and per-platform category mapping.

### Cited Findings

#### Claude (official docs)
- Current lineup: Fable 5.2 $8/$40, Opus 5.6 (`claude-opus-5-6`) $4/$20, Sonnet 5.6 (`claude-sonnet-5-6`) $2/$10, Haiku 5.5 (`claude-haiku-5-5`) $0.10/$0.50 per MTok input/output (Haiku prices are for prompts up to 100k tokens). All current models accept text and images. — [Models overview](https://platform.claude.com/docs/en/models/overview)
- Batch API is 50% off input and output. Claude 4.7+ models use a newer tokenizer producing about 30% more tokens for the same text. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Image cost = `ceil(w/28) × ceil(h/28)` visual tokens. 1092×1092 = 1,521 tokens. Claude 4.7+ models accept up to 2576 px long edge / 4,784 tokens; larger images are downscaled. Formats JPEG/PNG/GIF/WebP, 10 MB (base64) per image. — [Vision](https://platform.claude.com/docs/en/build-with-claude/vision)
- Documented limits: Claude does not read image metadata, cannot tell whether an image is AI-generated, gives approximate counts, may err on low-quality or rotated images, and cannot generate or edit images. — [Vision](https://platform.claude.com/docs/en/build-with-claude/vision)
- Structured outputs: `output_config.format` with `type: "json_schema"`; TypeScript helper `zodOutputFormat(Schema)` with `client.messages.parse()` returns typed `parsed_output`. String-length constraints are not enforced by the API; check `stop_reason` before parsing. — [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

#### OpenAI (official docs)
- Standard prices per MTok input/output: gpt-6.3-astra $8/$40; gpt-6.2-sol $2/$10; gpt-6.1-terra $1/$5; gpt-6-luna $0.10/$0.50; gpt-5.4-mini $0.75/$4.50. Batch is 50% off. — [OpenAI pricing](https://developers.openai.com/api/docs/pricing)
- Image editing/generation models (gpt-image-2 / 2.5 / 2.6): image input $8, image output $30 per MTok. — [OpenAI pricing](https://developers.openai.com/api/docs/pricing)
- Image input tokens: 32×32 px patches × 1.2 multiplier. This is documented for gpt-6-astra and gpt-5.6 variants; the page does not list gpt-6-luna or gpt-6.2-sol. — [Images and vision guide](https://developers.openai.com/api/docs/guides/images-vision)

#### Google Gemini (official docs)
- Paid tier per MTok input/output: Gemini Carbon $4/$20; Neon $3/$15; Helium $1.50/$7.50; Gemini 3.1 Flash-Lite $0.25/$1.50; 3.5 Flash-Lite $0.30/$2.50; 2.5 Flash-Lite $0.10/$0.40. — [Gemini pricing](https://aistudio.google.com/docs/pricing)
- **Price change in 3 days:** Gemini 3.8 Flash and 3.6 Flash go from $0.75/$3.75 to $1.50/$7.50 on 2027-01-01. — [Gemini pricing](https://aistudio.google.com/docs/pricing)
- Free-tier content is used to improve Google products for several models; paid-tier content generally is not. — [Gemini pricing](https://aistudio.google.com/docs/pricing)
- One image costs 1,120 input tokens by default on Gemini 3/4 (low 280, medium 560, ultra_high 2,240). — [Media resolution](https://aistudio.google.com/docs/media-resolution)
- Image editing output: Nano Banana 3 / 2.1 about $0.0336 per 1K image; Gemini 3 Pro Image $0.134 per 1K/2K image. — [Gemini pricing](https://aistudio.google.com/docs/pricing)

#### Korean models
- NAVER CLOVA Studio offers HCX-005, a multimodal (image-understanding) model, via Chat Completions v3 (excerpt). — [CLOVA Studio models](https://guide.ncloud-docs.com/docs/clovastudio-model)
- Image input is not supported on tuned models (excerpt). — [Chat Completions v3](https://api.ncloud-docs.com/docs/clovastudio-chatcompletionsv3)

#### Background removal and enhancement
- `rembg` is MIT-licensed; latest release v2.0.98 (2026-12-24). — [rembg GitHub](https://github.com/danielgatis/rembg)
- Bria RMBG-2.0 weights are CC BY-NC 4.0 (non-commercial; commercial use needs a Bria agreement) (excerpt). — [RMBG-2.0 model card](https://huggingface.co/briaai/RMBG-2.0)
- Meta SAM 3 uses a custom "SAM License": royalty-free and permits commercial use, with redistribution and prohibited-use conditions (excerpt). — [SAM 3 license](https://huggingface.co/facebook/sam3/blob/main/LICENSE)
- Photoroom Remove Background API is reported at about $0.02 per image (third-party, not vendor-verified) (excerpt). — [muzer.ai](https://muzer.ai/company/photoroom)
- remove.bg's standalone site/API were reportedly scheduled to stop on 2026-12-01; not confirmed against the vendor (excerpt). — [laptop251](https://laptop251.com/remove-bg-replacements-after-its-december-shutdown/)

#### Price comparables and category data
- Bunjang has an official Open API, but a key is issued only after a signed partner contract and partner account setup; contact partner_global@bunjang.co.kr. — [Bunjang Open API](https://api.bgzt.guide/)
- Its documented endpoints are: catalog downloads, List Categories, List Brands, Get/Search/Filter On-Sale Products, point charge endpoints, order create/confirm/get/list/cancel, and an order-status webhook. There is a "Product Condition" schema (useful for condition mapping). — [Bunjang Open API index](https://api.bgzt.guide/llms.txt)
- It provides a full product catalog file (daily 03:30 KST) and a changed-items segment catalog (hourly) (excerpt). — [Product Catalog](https://api.bgzt.guide/folder-2020772)
- Category and brand list endpoints exist (useful for category mapping) (excerpt). — [List Categories](https://api.bgzt.guide/api-10616447), [List Brands](https://api.bgzt.guide/api-10621607)
- Bunjang's terms revision effective 2025-09-17 prohibits automated collection and unauthorized use of service data (excerpt). — [Bunjang notice](https://help.bunjang.co.kr/notice/1001)

### Cost per listing (arithmetic)
Assumptions (mine, validate with token counting): 5 photos resized to 1092×1092; about 2,400 text input tokens (instructions, schema, category candidates, user note); about 1,500 output tokens including reasoning. Korean text token counts are not measured.

Image tokens:
- Claude: ceil(1092/28)=39, 39×39=1,521; ×5 = 7,605; total input ≈ 10,000.
- OpenAI: ceil(1092/32)=35, 35×35=1,225, ×1.2 = 1,470; ×5 = 7,350; total ≈ 9,750 (formula assumed to apply to these models).
- Gemini: 1,120×5 = 5,600; total ≈ 8,000.

| Model | Input cost | Output cost | Per listing | 1,000 listings |
|---|---|---|---|---|
| Claude Haiku 5.5 | 10,000×$0.10/1M = $0.0010 | 1,500×$0.50/1M = $0.00075 | **$0.0018** | $1.75 |
| Claude Sonnet 5.6 | 10,000×$2/1M = $0.020 | 1,500×$10/1M = $0.015 | **$0.035** | $35 |
| Claude Opus 5.6 | 10,000×$4/1M = $0.040 | 1,500×$20/1M = $0.030 | **$0.070** | $70 |
| gpt-6-luna | 9,750×$0.10/1M = $0.00098 | 1,500×$0.50/1M = $0.00075 | **$0.0017** | $1.73 |
| gpt-6.2-sol | 9,750×$2/1M = $0.0195 | 1,500×$10/1M = $0.015 | **$0.035** | $35 |
| Gemini 3.1 Flash-Lite | 8,000×$0.25/1M = $0.0020 | 1,500×$1.50/1M = $0.00225 | **$0.0043** | $4.25 |
| Gemini 3.8 Flash (2027 price) | 8,000×$1.50/1M = $0.012 | 1,500×$7.50/1M = $0.01125 | **$0.023** | $23 |

Optional add-ons: hosted background removal $0.02 × 1 cover photo = $0.02 (all 5 = $0.10), which can exceed the LLM cost; self-hosted rembg has no per-call fee but needs compute.

### Inferences
- Start with a cheap model (Haiku 5.5, gpt-6-luna, or Flash-Lite) and run an eval set of 50 to 100 real items; escalate to Sonnet-class only for low-confidence items (brand, model number, authenticity-sensitive fashion). Quality was not benchmarked here.
- Suggested flow: client resizes and strips EXIF, then one vision call returns `{title, description, brand, model, categoryCandidates[], conditionGrade, defects[{photoIndex, note}], attributes, missingInfoQuestions[], confidence}`. The model should ask about what photos cannot show (works or not, purchase date, accessories, size).
- Category mapping: maintain your own canonical taxonomy plus a hand-curated mapping table per platform; pass only the candidate list as a schema `enum`. Do not let the model invent category IDs.
- Condition and defects must be user-confirmed: a missed or invented defect creates buyer disputes.
- Restrict image enhancement to background removal, crop, and exposure. Generative editing can alter the appearance of the actual item and mislead buyers.
- Price suggestion for MVP: let the user enter a price, or show a deep link to each platform's own search for manual checking. Automated scraping of comparables conflicts with Bunjang's terms. Over time, use your own users' listed/sold prices. A web-search-grounded LLM estimate is possible (Claude web search $10 per 1,000 searches per the pricing page) but is not reliable sold-price data.

### Gaps
- No pricing found for HyperCLOVA X multimodal calls; Upstage Solar vision was not researched.
- Photoroom pricing not verified on the vendor page; image-editing API terms not reviewed.
- No 당근 or 후르츠패밀리 price or category API was found (absence in search, not proof).
- No model accuracy benchmarks for Korean secondhand goods.

## Q2. Upload approaches compared (API, assisted, extension, browser agents, mobile automation, computer use)

### Takeaway
No general-purpose public listing API was found for any of the three platforms, and 당근 explicitly bans posting by automation without prior permission. The lowest-risk design is "generate, then the user posts" (assisted), with a pre-fill Chrome extension only where a web form exists and after checking or obtaining platform permission.

### Cited Findings

#### Platform policy
- 당근: registering posts or comments by automated means (macro etc.) without 당근's prior permission, or selling/promoting/distributing such programs, is prohibited; violations can lead to restriction up to permanent ban (excerpt; the page returned 403 to a direct fetch). — [당근 고객센터](https://www.daangn.com/wv/faqs?q=%EC%9A%B4%EC%98%81%EC%A0%95%EC%B1%85&from_tag=true)
- 번개장터 operating policy (effective 2026-08-05) bans using the service by non-normal methods such as "자동 접속 프로그램 등을 사용하는 등 정상적인 방법이 아닌 방법" (in a clause about disrupting normal service), and listing in violation of the company's form and limits. There is no clause naming macros. Feature restrictions escalate 3 / 15 / 30 days with post deletion, and permanent removal is possible. — [번개장터 운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)
- 후르츠패밀리 terms prohibit using the app by methods other than those the company guides (excerpt; the page seen showed a 2019 effective date and may be outdated). — [서비스 이용약관](https://intercom.help/fruits-family-co/ko/articles/3683933)

#### Web listing surfaces (decides whether an extension is possible)
- 번개장터: PC web registration exists (번개페이 applies automatically to items listed from the latest app and PC web); 프로상점 (free to join for any member) lists "상품 일괄등록" among its features (excerpt; FAQ pages are JS-rendered, so exact page-to-claim mapping is unverified). — [FAQ 11/539](https://help.bunjang.co.kr/faq/11/539), [FAQ 11/530](https://help.bunjang.co.kr/faq/11/530), [판매자센터](https://seller.bunjang.co.kr/proshop/intro). A third-party blog says the opposite (selling is app-only) (excerpt). — [blog](https://li.ddolbestory.com/2026/08/bunjang-app-download.html)
- 후르츠패밀리: standard registration is in the app (photos up to 10, info, price, shipping). — [등록 방법](https://intercom.help/fruits-family-co/ko/articles/10574948). Registered business sellers get "PC 상품 업로드" (web registration). — [사업자 정보 등록 안내](https://intercom.help/fruits-family-co/ko/articles/11536492)
- 후르츠패밀리 requires at least 3 product images (front, back, detail) (excerpt). — [운영 정책](https://intercom.help/fruits-family-co/ko/articles/12049796)

#### a) Official API
- 번개장터 Open API: partner contract required. **It has no endpoint to create, update or delete a seller's listing**; product endpoints are read-only and order/point endpoints are buyer/reseller-side. — [API index](https://api.bgzt.guide/llms.txt), [overview](https://api.bgzt.guide/)
- 당근 opened an advertising Open API beta and ads MCP; no used-goods posting API was found (excerpt). — [한국경제](https://www.hankyung.com/article/202611093475i)

#### b) Assisted semi-automation
- Android: `ACTION_SEND_MULTIPLE` passes multiple image URIs (via `FileProvider` or MediaStore) to an app the user picks; it is up to the receiving app to parse the data. — [Android sharing](https://developer.android.com/training/sharing/send)
- Web Share API can share image files from a PWA; needs HTTPS, a user gesture and `navigator.canShare({files})`; it is "limited availability" (not Baseline). — [MDN navigator.share](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)
- App Store: 4.2 minimum functionality (more than a repackaged website); 5.2.2 an app that uses or accesses a third-party service must be specifically permitted by its terms, with proof on request; 5.1.2(i) sharing personal data with third-party AI needs clear disclosure and explicit permission. — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)

#### c) Chrome extension pre-fill (Manifest V3)
- `HTMLInputElement.files` exposes the selected `FileList`. — [MDN files](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/files)
- `chrome.debugger` can use the CDP `DOM` domain, but attaching shows a warning bar in every window of the profile (Cancel ends the session); enterprise policy can block it. — [chrome.debugger](https://developer.chrome.com/docs/extensions/reference/api/debugger)
- Chromium's `DOM.setFileInputFiles` checks a file-access flag before acting. — [dom_handler.cc](https://chromium.googlesource.com/chromium/src/+/main/content/browser/devtools/protocol/dom_handler.cc) (excerpt)

#### d) Browser automation and agent frameworks
Latest releases (GitHub API, 2026-12-29):

| Tool | Version (date) | License |
|---|---|---|
| [Playwright](https://github.com/microsoft/playwright) | v1.66.1 (12-18) | Apache-2.0 |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | v0.0.88 (12-17) | Apache-2.0 |
| [browser-use](https://github.com/browser-use/browser-use) | 1.0.12 (12-08) | MIT |
| [Stagehand](https://github.com/browserbase/stagehand) | 4.5.0 (12-16) | MIT |
| [Skyvern](https://github.com/Skyvern-AI/skyvern) | v1.0.59 (12-19) | AGPL-3.0 |
| [mobile-mcp](https://github.com/mobile-next/mobile-mcp) | 1.0.24 (12-24) | Apache-2.0 |
| [Maestro](https://github.com/mobile-dev-inc/Maestro) | cli-2.14.0 (12-14) | Apache-2.0 |
| [Appium](https://github.com/appium/appium) | base-driver 11.0.3 tag (12-09) | Apache-2.0 |

- Playwright MCP works from accessibility snapshots rather than pixels; its Chrome extension can attach to the user's existing logged-in tabs; `browser_file_upload` takes absolute paths; the README says "Playwright MCP is not a security boundary." — [README](https://github.com/microsoft/playwright-mcp)
- Claude's browser use tool (`browser_toolset_20260801`, status stable) is client-executed in your own browser. Docs require treating page content as untrusted (prompt injection) and having a human confirm consequential actions; `file_upload` is disabled by default and should be restricted to an allowlisted directory. — [Browser use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool). Toolset adds about 6,600 input tokens per request. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

#### e) Mobile automation
- Google Play: the Accessibility API "is not designed and cannot be requested for" remote call audio recording or "an app that autonomously initiates, plans, and executes actions or decisions". Non-accessibility tools need in-app disclosure and consent, must document the use in the listing, and must prefer narrower APIs. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/16558241?hl=en)
- iOS: apps may only use public APIs (2.5.1), must be self-contained, may not read or write outside their container, and may not change other apps' functionality (2.5.2). — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- Real iPhone automation needs developer tooling: mobile-mcp requires go-ios, WebDriverAgent on the device and a tunnel (excerpt). — [mobile-mcp](https://github.com/mobile-next/mobile-mcp). WebDriverAgent must be signed with a development team (excerpt). — [BrowserStack](https://www.browserstack.com/guide/appium-ios-tutorial). Maestro has no official physical-iOS support (excerpt). — [dev.to](https://dev.to/omnarayan/maestro-on-real-ios-devices-working-guide-5dfk)

#### f) Computer-use agents
- Claude: computer use toolset `computer_toolset_20260801` (desktop screenshots, mouse, keyboard), about 4,500 input tokens overhead plus screenshots. — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), [Computer use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)
- Gemini computer use covers browser, mobile and desktop, with mobile actions such as `open_app`, `long_press_at`, `go_home` (excerpt). — [Google Cloud docs](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/computer-use), [Gemini API docs](https://ai.google.dev/gemini-api/docs/computer-use)
- OpenAI "dots" (DevDay 2026) are always-on ChatGPT agents with their own cloud computer and browser, for Pro and Business Premium in eligible markets; third-party services connect through a plugin backed by an MCP server, and no public API for dots was announced (excerpt). — [DataCamp](https://www.datacamp.com/blog/openai-dots), [Apidog](https://apidog.com/blog/what-are-chatgpt-dots/)

### Comparison (my assessment)

| Approach | Can do | Limits | Maintenance | Suspension risk | Store issues |
|---|---|---|---|---|---|
| Official API | Reliable, sanctioned publish | Unavailable today (Bunjang API has no listing-create endpoint; no 당근 or 후르츠 listing API found) | Low | None if contracted | None |
| Assisted (copy, save, share) | Works for app-only 당근 | Manual taps and field entry | Very low | Lowest | Low (keep 5.1.2(i), 5.2.2 in mind) |
| Extension pre-fill, user publishes | Fill web forms in own session | Desktop only; only where web form exists | Medium-high (DOM changes break adapters) | Grey area; not explicitly permitted anywhere | Chrome Web Store review (not researched) |
| Playwright / agents | Unattended posting | Login/session handling; non-deterministic (LLM agents) | High | High: matches the "automation" bans | n/a for server; credential custody problem |
| Android Accessibility / ADB / Appium | Drive native apps | ADB/Appium need developer setup, not consumer-friendly | High | High | Autonomous Accessibility use barred on Play |
| Computer-use / screen agents | Any UI | Slow, costly, errors, prompt injection | Medium code, high supervision | High | Platform-dependent |

Illustrative agent upload cost (assumption, not measured): 15 model calls averaging 20,000 input tokens = 300,000 × $2/1M = $0.60, plus 5,000 output × $10/1M = $0.05, about $0.65 per platform on Sonnet 5.6 before caching, roughly 19 times the content-generation call.

### Inferences
- "User presses publish" lowers risk but does not make pre-fill permitted. 당근's wording covers registering content by automated means; ask each platform in writing before shipping a public extension.
- Extension file upload is likely feasible without `chrome.debugger`: fetch processed images as `File` objects, add them to a `DataTransfer`, assign `input.files = dt.files`, and dispatch `change`. This is the common technique, but the fetched MDN page does not document assignment, and it was not tested on Bunjang or FruitsFamily. Make this a one-day spike. Do not try to defeat a site that rejects it; fall back to manual drag-and-drop.
- For framework-controlled (React) forms, setting `.value` alone may not update state; adapters need proper input events and a post-fill verification.
- iOS has no third-party equivalent of Android's AccessibilityService for driving other apps; this follows from the sandbox rules above.
- A server that stores users' marketplace passwords or session cookies to post on their behalf should be ruled out (account takeover liability and likely terms breach).

### Gaps
- Whether 당근 offers any web form for used-goods posting, or accepts shared text/images via a share target or deep link, was not found. Test on real devices.
- Whether a standard (non-business) 번개장터 member can use the PC web registration form today: sources conflict. 후르츠 web upload is business-only per its help page.
- Chrome Web Store program policies, MV3 service-worker/side-panel specifics, and iOS Share Extension docs were not researched.
- Secondary sources say Google Play still permits deterministic, human-scripted automation and date the autonomy wording to 2026-01-28 ([openally.ai](https://openally.ai/blog/how-ai-agents-do-things-on-your-phone), [myappmonitor](https://myappmonitor.com/blog/google-play-accessibility-services-policy-update)); the official excerpt retrieved showed neither.

## Q3. Sanctioned channels for agent actions (WebMCP, MCP Apps, AppFunctions, App Intents/Siri, Gemini screen automation)

### Takeaway
All are real in 2026 but none gives a third-party app a production way to post listings to 당근, 번개장터 or 후르츠 today: WebMCP, AppFunctions and Siri AI actions require the marketplace itself to implement them, and are still in trial or preview.

### Cited Findings
- WebMCP: "proposed web standard", origin trial from Chrome 149, imperative JavaScript API and declarative HTML-form annotations, gated by the `tools` Permissions Policy; designed mainly for local, human-in-the-loop browsing; page lists an Intent to Ship (last updated 2026-10-07). — [Chrome docs](https://developer.chrome.com/docs/ai/webmcp)
- The trial was reported extended to 2027-03-30 (excerpt). — [André Bandarra](https://x.com/andreban/status/2120189695887864305). Another December source reports Chrome 166 / 2027-05-25 and says there is no Intent to Ship; this conflicts with the Chrome docs page (excerpt). — [search result set, e.g. mcpplaygroundonline](https://mcpplaygroundonline.com/blog/what-is-webmcp)
- MCP Apps (interactive UI inside AI chat) became the first official MCP extension on 2026-01-26, supported by Claude web and desktop at launch (excerpt). — [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/). ChatGPT implements the MCP Apps standard (excerpt). — [OpenAI Apps SDK](https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt)
- Android AppFunctions: apps expose functions to agents; Gemini integration goes through a developer preview (excerpt). — [Android docs](https://developer.android.com/ai/appfunctions). As of October 2026 no GA or date for opening Gemini beyond trusted testers (excerpt). — [testerscommunity](https://www.testerscommunity.com/blog/android-appfunctions-explained)
- Apple: third-party Siri AI actions via App Intents are in developer preview in iOS 27.3 betas; general availability and App Store submissions expected in the coming months / spring; the EU is excluded; Korean is among Siri AI languages (excerpt, secondary reports). — [basic-tutorials](https://basic-tutorials.com/news/siri-ai-opens-up-to-all-apps-developer-preview-with-app-intents-and-skills/), [Data Phoenix](https://dataphoenix.info/news/apple-siri-ai-app-intents-ios-27-3-preview), [eloutput](https://en.eloutput.com/news/general/Apple-opens-Siri-AI-to-third-party-apps-with-iOS-27.3--but-EU-iPhones-will-still-not-use-it./)
- Gemini screen automation on Android launched in early 2026 (excerpt). — [TechCrunch](https://techcrunch.com/2026/02/25/gemini-can-now-automate-some-multi-step-tasks-on-android/). It has daily usage limits (excerpt). — [9to5Google](https://9to5google.com/2026/03/13/gemini-screen-automation-limits/)
- By late 2026 the supported list reportedly reached 114 to 134 apps; the listed Korean apps (11st, Gmarket, Kakao T, Catchtable, Naver Calendar, etc.) do not include 당근 (excerpt). — [SammyGuru](https://sammyguru.com/gemini-task-automation-apps-list/), [tech-ish](https://tech-ish.com/2026/11/16/gemini-task-automation-galaxy-apps/)

### Inferences
- A user cannot rely on Gemini or Siri to post to these marketplaces yet; do not put this on the MVP critical path.
- What your own app can do now: expose "create listing draft" as an MCP server (optionally with an MCP Apps review UI) so users of Claude or ChatGPT can create drafts; later add App Intents and AppFunctions for "make a listing from these photos".
- Design platform adapters so a future official channel (API, WebMCP tool) can replace a DOM adapter without changing the canonical model.

### Gaps
- No evidence that 당근, 번개장터 or 후르츠패밀리 has announced WebMCP, AppFunctions, or Siri App Intents support.
- Korean availability of third-party Siri AI actions and current AppFunctions status in December 2026 are unconfirmed from primary sources.

## Q4. Recommended MVP reference architecture and roadmap

### Takeaway
Build a TypeScript web app (PWA) that generates and lets the user review a canonical listing, then hand off per platform: copy/share/save for 당근 and app-only flows, and a thin MV3 extension for web forms where allowed. No server-side posting and no stored marketplace credentials.

### Cited Findings (constraints that drive the design)
- JSON-schema output with Zod typing is available in the Claude TypeScript SDK. — [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- Automated posting is prohibited by 당근 without permission. — [당근 고객센터](https://www.daangn.com/wv/faqs?q=%EC%9A%B4%EC%98%81%EC%A0%95%EC%B1%85&from_tag=true) (excerpt)
- Third-party AI data sharing must be disclosed and consented on iOS. — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- File sharing from web needs a user gesture and capability detection. — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)

### Inferences (the recommendation)

#### Stack (fits a React/Next.js/Vue + TypeScript developer)
- Web/PWA: Next.js (App Router), mobile-first capture, photo reorder, review form, per-platform tabs.
- API: Next.js route handlers or a small Node service; Zod schemas shared by web, API and extension (monorepo: `apps/web`, `apps/extension`, `packages/schema`, `packages/adapters`).
- Queue: Postgres-backed job queue, or BullMQ + Redis. Jobs: image resize/EXIF strip, background removal, LLM generation. No "publish" job.
- Storage: S3-compatible bucket, private objects, short-lived signed URLs, auto-delete after N days. DB: Postgres.
- LLM: provider interface with one implementation first; log tokens, latency and user edits per field to build an eval set.
- Extension: MV3 + TypeScript; side panel or popup lists drafts; content script per platform; host permissions limited to those domains; no `debugger` permission; no remote code.
- Mobile (phase 3, only if needed): React Native/Expo for camera, save-to-album and native share sheet.

#### Flow
upload photos + notes -> preprocess -> vision LLM (structured) -> ask missing-info questions -> **human review (required: price, condition, defects, category)** -> adapter renders per platform -> handoff (share/save/copy, or extension pre-fill) -> **user presses publish in the marketplace** -> user marks "posted" with URL.

#### Data model

```ts
type Listing = {
  id: string; userId: string; status: 'draft' | 'reviewed' | 'archived';
  photos: { id: string; key: string; order: number; processedKey?: string }[];
  title: string; description: string;
  brand?: string; model?: string; categoryKey: string; // your taxonomy
  condition: 'new' | 'like_new' | 'used' | 'heavily_used' | 'for_parts';
  defects: { photoId?: string; note: string; confirmedByUser: boolean }[];
  price: { amountKRW: number; negotiable: boolean };
  attributes: Record<string, string>; // size, color, ...
  delivery: { direct: boolean; parcel: boolean; feePayer?: 'buyer' | 'seller' };
};

type PlatformDraft = {
  listingId: string; platform: 'daangn' | 'bunjang' | 'fruits';
  fields: Record<string, unknown>; photoIds: string[];
  status: 'ready' | 'handed_off' | 'user_confirmed_posted' | 'sold';
  externalUrl?: string; adapterVersion: string;
};

interface PlatformAdapter {
  capabilities: { web: boolean; maxPhotos: number; minPhotos?: number };
  toDraft(l: Listing): PlatformDraft;   // truncation, category map, tone
  validate(d: PlatformDraft): string[]; // shown in review UI
}
```
Notes: if you use Claude structured outputs for `attributes`, list explicit keys or use an array of `{key, value}` (the docs say maps with unknown keys are not filled). Verify photo limits per platform (후르츠: 10 max, 3 min per help pages; 번개장터: 12 per FAQ excerpt).

#### Credentials and safety
- Platform logins stay in the user's browser/app. Never collect passwords, cookies or tokens.
- LLM keys server-side only; per-user rate limits; consent screen naming the AI vendor; strip EXIF location; detect or warn about faces, addresses, serial numbers in photos.
- Extension stores only your own service token; filling happens on an explicit click; never auto-click publish; no bulk loop.

#### Phased roadmap
1. **Phase 0 (days):** read current terms of all three, send permission/partnership inquiries (Bunjang partner_global@bunjang.co.kr), manually check which web forms exist, spike file-input fill, build a 50-item eval set.
2. **Phase 1 (MVP):** PWA + generation + review + assisted handoff (copy buttons, image save, Web Share) for all three. Measure time saved and field edit rate.
3. **Phase 2:** MV3 extension pre-fill for 번개장터 web and 후르츠 business web upload, only if terms/permission allow; adapter health checks and graceful fallback to copy mode.
4. **Phase 3:** native share app if PWA sharing is inadequate; price history from your own users; MCP server for agent users.
5. **Watch:** platform APIs/partnerships, WebMCP shipping, AppFunctions GA, Siri App Intents release.

Avoid for a consumer product: unattended Playwright or agent posting, Android Accessibility autonomous agents, server-held sessions. Agents and Playwright MCP are still useful to the developer for building and testing adapters.

### Gaps
- No load, latency or development-time estimates were researched.
- Korean legal review (개인정보보호법, 전자상거래 duties for business sellers) was not researched and is needed before launch.
- Library choices (queue, Expo modules, extension build tools) are engineering judgment; their current versions were not verified.
