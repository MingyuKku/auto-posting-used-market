# Agent-based auto posting/uploading: real examples and best practices

Research date: 2026-12-29. Markers used below:
- [fetched] = the page was opened and read (through a summarizing fetch tool; re-check exact wording before quoting).
- [search summary] = taken from a search tool's summary of the result; the page was NOT opened. Treat as a lead, verify before quoting.

## 1. Korean examples (당근 / 번개장터 automatic posting)

### Takeaway
No first-hand blog or news account of someone running an AI agent that publishes to 당근 was found. What exists is small: personal GitHub tools (Playwright, or copy-paste helpers), paid macro programs, and the platforms' own AI drafting features. The one active Korean tool inspected keeps 당근 upload manual and hands 번개장터 upload to a chat agent called "피클".

### Cited Findings
- **dream-karrot** (PWA for a used-clothing shop, 97 commits, 0 stars, latest release notes v57 dated about 12/23): splits one photo set into cuts, stamps a product code, generates listing text with OpenAI APIs, tracks listed/sold status on both platforms. For 당근 the staff copy title/text and paste into the app by hand. For 번개장터 it copies a request text to paste into a chat tool called 피클. Stack: single HTML file, Firebase Firestore, GitHub Pages; OpenAI key kept in browser localStorage. No mention of platform terms or sanctions. [fetched] — [Source](https://github.com/jiwoncap1516-creator/dream-karrot)
- The request text that tool generates begins "번개장터에 아래 상품을 올려줘:", lists product code, name, measurements, price, category, hashtags, and ends "사진은 공유함(업로드·공유 탭)의 분할컷을 그대로 쓰고, 올린 뒤 알려줘." (function sharePickleText, file read directly). Sold items are delisted the same way ("번개장터에서 아래 품번 내려줘: …", per its README). — [index.html](https://raw.githubusercontent.com/jiwoncap1516-creator/dream-karrot/main/index.html), [README](https://raw.githubusercontent.com/jiwoncap1516-creator/dream-karrot/main/README.md)
- **secondhand-sync** (TypeScript + Playwright driving real Chrome, 0 stars, 1 commit): mirrors a seller's 번개장터 listings to 중고나라 (create/update/mark sold/hide). Safety design: separate Chrome profile with manual login, never stores passwords or codes; `whoami` check blocks runs on the wrong account; stops if extra verification appears; `collect` and `plan` change nothing; `apply` requires `--confirm`; `--dry-run` fills forms without saving; `--limit 1`; plans expire after one hour; only explicitly linked items are updated (title similarity only suggests links); re-runs skip applied work; warns selectors may change and to stay within site terms. No sanction or breakage report. [fetched] — [Source](https://github.com/YongJin-Jo/secondhand-sync)
- Paid automation exists: a Kmong gig registers 번개장터 products from an Excel sheet including image upload [search summary] — [Kmong](https://kmong.com/gig/537169); vendors sell "번개장터 자동등록" macro programs that advertise daily/monthly registration caps [search summary] — [marketingmonster](https://marketingmonster.kr/product/%EB%B2%88%EA%B0%9C%EC%9E%A5%ED%84%B0-%EC%9E%90%EB%8F%99%EB%93%B1%EB%A1%9D%EA%B8%B0), [ckm-marketing](https://ckm-marketing.kr/20/?bmode=view&idx=17460256)
- OpenClaw / agent-skill examples for Korean used markets are read-only: openclaw-used-market-watch searches, monitors and briefs on 당근/번개장터/중고나라 and drafts seller inquiries; it is not a posting tool [search summary] — [Source](https://github.com/twbeatles/openclaw-used-market-watch). NomaDamas/k-skill includes 당근 public-web listing search only [search summary] — [Source](https://github.com/NomaDamas/k-skill)
- Adjacent: a thesis repo implements an agent-based product registration pipeline (classification agent, form-conversion module, auto-input module), not tied to a used-market platform [search summary] — [Source](https://github.com/polaris13111-bot/ai-agent-product-registration)
- Adjacent (community-post publishing, not a marketplace), GPTers post 2026-03-20: OpenClaw browser automation entered title, body and tags into the GPTers editor. The dedicated OpenClaw browser was unstable and Comet lacked a CDP endpoint; the workaround was attaching to an already logged-in Chrome through remote debugging. Publication was not explicitly confirmed; no approval step described. [fetched] — [Source](https://www.gpters.org/nocode/post/attempt-automate-gpters-case-BfRiH2Cqo5WeEm0)
- Platforms' own AI listing features (competing baseline):
  - 당근 offers AI writing from photos including multi-item listing generation [search summary] — [Platum](https://platum.kr/archives/273101)
  - 번개장터: reported 42% increase in registrations after its AI product registration feature (company's own figure, April 2026) [search summary] — [Herald](https://www.heraldk.com/article/2026042918221156652)
  - 중고나라: AI registration drafts title/category/description from photos; company reported 60%+ of new sellers used it in 3 months and about 15% shorter registration time (2025) [search summary] — [Dailian](https://www.dailian.co.kr/news/view/1564751/%EC%A4%91%EA%B3%A0%EB%82%98%EB%9D%BC-AI-%EC%83%81%ED%92%88-%EB%93%B1%EB%A1%9D-%EA%B8%B0%EB%8A%A5-%ED%99%95%EB%8C%80-2025)
- Terms relevant to "were accounts sanctioned": 번개장터 service operation policy (effective 2026-08-05) prohibits "자동 접속 프로그램 등을 사용하는 등 정상적인 방법이 아닌 방법으로 서비스를 이용하여 회사의 정상적인 서비스를 방해하는 행위", listing in violation of the company's listing format/limits, and repeated use without trading intent or false information; restrictions escalate (e.g. first-stage 3-day limit) and can include blocking product registration/editing. The fetched text does not use the words 매크로 or 자동화 and has no explicit duplicate-listing clause. [fetched] — [Source](https://terms.bunjang.co.kr/terms/service-policy.html)
- 번개장터 announced an amendment (effective 2025-09-17) banning automated collection/copying of service data by crawlers/scrapers and unauthorized AI-training use [search summary; exact notice page not confirmed] — [Source](https://help.bunjang.co.kr/notice/1001)

### Inferences
- Korean builders who care about account safety tend to stop short of unattended publishing (copy-paste for 당근; dry-run/confirm gates for Playwright). This rests on only two inspected repos.
- "피클" in dream-karrot is plausibly the Pickle personal AI assistant the user asked about, used as a delegated browser operator. The repo does not say what 피클 is, so this is unconfirmed. Whoever researches Pickle should check it.
- The 번개장터 clause is conditioned on disrupting normal service, but that wording is not a permission for automation; the company retains discretion.
- Since 당근, 번개장터 and 중고나라 already draft listings from photos, a new service's value is more in multi-platform reuse, inventory/status sync, bulk handling and delisting than in drafting alone.

### Gaps
- No confirmed first-hand report of an account being sanctioned (or not) for AI-agent listing on 당근 or 번개장터. Absence in search results is not evidence of safety.
- 당근 terms: a search summary of 당근 help-center pages indicated that automated mass content creation, abnormal API calls and macro/scraping access are prohibited with possible permanent restriction, but the exact page and Korean wording were not confirmed and the help-center fetch returned HTTP 403. Verify manually before relying on it: [help center](https://www.daangn.com/wv/faqs?q=%EC%9A%B4%EC%98%81%EC%A0%95%EC%B1%85&from_tag=true).
- 후르츠패밀리: no automation example found; its terms were not researched.
- No relevant velog/tistory/brunch/GeekNews/YouTube build log with results was surfaced.

## 2. Global examples (agents, open source, n8n, platform products)

### Takeaway
Community Claude-based selling kits exist for Facebook Marketplace and DBA.dk, and they deliberately keep humans on publish, price and pickup. Meanwhile Meta and eBay now ship photo-to-draft natively, with seller approval before anything goes live, and several platforms' terms restrict bots.

### Cited Findings
- **maverickmaltin/marketplace-skill** (MIT, 74 stars, 7 forks, 5 commits): 13 Claude skills (listing from photos, price check, photo studio, replies, negotiator, cross-post, relist, sales tracking). "It never posts a listing for you"; the cross-poster fills forms and stops before the final submit button. Negotiator shows each reply before sending (an optional autopilot is off by default). Notes that sending many messages fast can get an account limited and that Facebook might not let the agent in. No sales or success figures. [fetched] — [Source](https://github.com/maverickmaltin/marketplace-skill)
- **thevfxsupervisor/marketplace-agent** (MIT, Claude Code playbook + Python, 0 stars, 2 commits, notes reflect October 2026): DBA.dk and Facebook Marketplace via a browser tool such as Claude in Chrome with the user already logged in; author tested on a ten-day sale. Agent never signs in or touches payment; humans decide prices/offers and recipients; after posting it verifies each ad on the public page "rather than trusting that the form saved"; flags a common scam pattern; says to check marketplace terms. No ban reported. [fetched] — [Source](https://github.com/thevfxsupervisor/marketplace-agent)
- **Meta (March 2026)**: Facebook Marketplace's Meta AI creates a draft listing from photos, suggests a price from similar local items, and can auto-reply to "is this still available" using listing details; sellers can edit/preview [search summary] — [Meta newsroom](https://about.fb.com/news/2026/03/facebook-marketplace-new-meta-ai-tools-make-selling-faster-and-easier), [TechCrunch 2026-03-12](https://techcrunch.com/2026/03/12/facebook-marketplace-now-lets-meta-ai-respond-to-buyers-messages)
- **eBay camera-first listing** (announcement appears to be from December 2026): seller takes photos, AI identifies the item and fills details for review; consumer sellers in AU, FR, DE, IT, UK, US; nothing goes live without seller approval [search summary] — [eBay Inc](https://www.ebayinc.com/stories/news/ebay-makes-selling-easier-with-a-new-camera-first-experience/)
- **eBay bulk listing tool**: scans images, suggests category/title/item specifics, creates drafts; prefills only when confident; sellers remain responsible for accuracy [search summary] — [eBay Innovation](https://innovation.ebayinc.com/stories/magical-bulk-listing-tool-is-ebays-latest-ai-powered-time-saver-for-sellers/)
- **eBay agreement update (posted 2026-01-20)**: bans "buy-for-me agents, LLM-driven bots, or any end-to-end flow that attempts to place orders without human review" without permission, on top of the older ban on robots/scrapers. This clause is about buying, not listing. Effective date reported as 2026-02-20, with a conflicting report of another date [search summary] — [The Register](https://www.theregister.com/2026/01/22/ebay_updates_legalese_to_ban/), [EcommerceBytes](https://www.ecommercebytes.com/2026/01/21/ebay-bans-ai-shopping-agents-updates-arbitration-provision/)
- **Vinted** terms bar external software such as bots, scrapers and crawlers (including for promoting items) unless Vinted authorises it, and Vinted may use automated detection [search summary; multiple versions in results, check current] — [Source](https://www.vinted.com/terms_and_conditions)
- **Mercari** terms (Europe) prohibit robots/spiders/automated means or unprovided interfaces to access the service [search summary] — [Source](https://www.mercari.com/uk/terms-and-conditions/)
- **n8n**: templates found cover parts of the flow only: form with a photo URL to Gemini listing copy + Google Sheets + Telegram ([template 24563](https://n8n.io/workflows/24563-create-product-listings-and-social-captions-with-gemini-google-sheets-and-telegram/)); photo to caption with Telegram approval ([template 8731](https://n8n.io/workflows/8731-generate-social-media-captions-for-product-images-with-gemini-ai-and-telegram-approval/)); Telegram photo to ad image with confirmation before Facebook posting ([template 9561](https://n8n.io/workflows/9561-automate-product-ad-creation-with-telegram-falai-and-facebook-posting/)). No template combining photos, approval and marketplace publishing was found [search summary].
- An agency case study: iPhone shortcut -> Google Drive -> n8n generates SEO title/description which the seller pastes into Vinted or eBay; claims about 1.5 hours saved per item (self-reported) [search summary] — [Contra](https://contra.com/community/GWV3aK6m-automate-your-vinted-and-e-bay-listings)
- A blog-level architecture uses a human approval step before publishing approved listings to Shopify (GraphQL) and eBay (Inventory API) [search summary] — [Luminous Digital Visions](https://luminousdigitalvisions.com/blog/ai-ecommerce-listing-automation)
- A blog warns that AI-generated or heavily enhanced listing photos can trigger platform duplicate detection and recommends original photos with light enhancement (secondary source, unverified claim) [search summary] — [AgentModeAI](https://agentmodeai.com/operators/ai-marketplace-image-workflow-marktplaats-vinted/)

### Inferences
- The dominant safe pattern is "AI prepares, human submits" (fill form and stop, or copy-ready text). Fully unattended publishing is mostly offered by commercial cross-listers and macros, whose reliability and account risk were not verifiable.
- Platform-native drafting by Meta, eBay and Korean platforms shows the drafting step is becoming a commodity.

### Gaps
- No independent first-hand report with success rates or bans for Claude Cowork, ChatGPT agent, OpenClaw or browser-use listing items on Facebook Marketplace, Vinted, Mercari or eBay. Nothing specific to ChatGPT agent or browser-use listing was found.
- n8n template usage counts and maintenance activity were not collected.
- Facebook/Meta's own terms on agent-driven listing were not checked.
- Mercari's native AI listing feature was not confirmed from an official source.

## 3. Social/commerce auto-posting as an analogy (official APIs)

### Takeaway
The mature social-posting stack (e.g. Postiz) is built on official, platform-approved OAuth APIs and then exposes an API/CLI/MCP layer for agents. No equivalent official listing API for 당근 or 번개장터 consumer sellers surfaced in this research.

### Cited Findings
- **Postiz** (gitroomhq/postiz-app, open source; third-party snapshots put it at about 38k-39k stars in late 2026) ships scheduling plus MCP server, CLI and public API for agents [search summary] — [Repo](https://github.com/gitroomhq/postiz-app), [review](https://explainx.ai/blog/postiz-open-source-agentic-social-media-scheduler-mcp-cli-self-host-agpl-guide-2026)
- Its README states the hosted service uses official, platform-approved OAuth flows and does not collect, store or proxy users' API keys or access tokens [search summary] — [Source](https://github.com/gitroomhq/postiz-app)
- eBay has an Inventory API that automation builders use to publish approved listings [search summary] — [Source](https://luminousdigitalvisions.com/blog/ai-ecommerce-listing-automation)

### Inferences
- Design the uploader as per-platform "adapters" with a declared capability: (1) official API, (2) assisted manual (prefill/copy/share, human presses publish), (3) browser automation only where terms allow or written permission exists. The core product (drafting, approval, inventory state) then survives any adapter being removed.
- Tokens and API scopes are safer than holding marketplace passwords or session cookies on a server.

### Gaps
- Whether 당근 비즈니스, 번개장터 pro-seller/open API or 후르츠패밀리 offer partner listing APIs was not researched here.
- Posting limits and review requirements of individual social APIs were not researched.

## 4. Agent design best practices (Anthropic, OpenAI, Google, engineering practice)

### Takeaway
Use a fixed workflow with LLM steps only where judgment is needed, require approval bound to the exact payload before publishing, treat all page and message content as untrusted, make publishing idempotent and verified, and evaluate on real outcomes.

### Cited Findings
Workflow vs agent
- Anthropic (2024-12-19, older but foundational): workflows orchestrate LLMs through predefined code paths; agents direct their own process. Start with the simplest solution (often one LLM call); use workflows for well-defined predictable tasks and agents only for open-ended ones; agents cost more and compound errors, so sandbox, add stopping conditions, checkpoints, and check ground truth at each step; design tools so mistakes are hard to make. [fetched] — [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

Human-in-the-loop
- Anthropic (2026-05-13): pause for user confirmation before irreversible actions such as submitting forms, sending messages or modifying data; it calls this the single most effective mitigation against prompt injection. [fetched] — [Best practices for computer and browser use](https://claude.com/resources/articles/best-practices-for-computer-and-browser-use-with-claude)
- OpenAI Agents SDK: mark tools `needsApproval`; the run pauses with a serializable state and resumes after approve/reject. Show the reviewer the exact arguments; "Bind approval to those arguments and request a new decision if they change." Test the declined-approval path and check side effects. [fetched] — [Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals)
- OpenAI practical guide: escalate to a human on exceeding retry/action limits and for sensitive, irreversible or high-stakes actions; rate tools by read/write, reversibility, permissions, financial impact [search summary] — [PDF](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)
- Google Cloud architecture guidance: humans able to monitor, override and pause agents; least-privilege per-agent identity; observability [search summary] — [Source](https://docs.cloud.google.com/architecture/multiagent-ai-system)

Prompt injection and browsing-agent safety
- Anthropic computer-use practices: tell the model that on-page/email/UI text is not user instruction; give only needed permissions; the official computer-use tool includes built-in injection classifiers on by default, custom tool definitions currently do not. [fetched] — [Source](https://claude.com/resources/articles/best-practices-for-computer-and-browser-use-with-claude)
- Claude in Chrome became generally available on all paid plans (2026-08-26). Anthropic-reported injection success with probes plus safety classifier: 0% for Sonnet 5, Opus 5, Mythos 5; 0.3% for Fable 5; before additional safeguards Opus 4.5 17.6%, Opus 5 3.8% (vendor's internal testing). [fetched] — [GA announcement](https://claude.com/resources/articles/claude-in-chrome-generally-available)
- Claude in Chrome safety page: risk "is not zero"; cites under 0.08% for its Opus 4.8 configuration (a different measurement from the GA figures); recommends trusted sites, a separate browser profile without banking/government accounts, reviewing actions on new sites; user stays responsible for content published or messages sent. [fetched] — [Source](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely)
- Claude in Chrome permission modes: Manual, Auto (classifier blocks unsafe actions), Skip (nothing checks). Explicit permission always required for changing permissions, granting authorizations, entering potentially sensitive info, permanent deletion. Prohibited: purchases, account creation, handling card/ID data, following instructions from emails or web content, among others. Publishing is not listed as an action that always requires permission. [fetched] — [Permissions guide](https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide)
- OpenAI states prompt injection remains an open challenge and hardens its browser agent with an automated RL attacker [search summary; date may be 2025] — [Source](https://openai.com/index/hardening-atlas-against-prompt-injection/)

Credential handling
- Playwright: saved auth state files "may contain sensitive cookies and headers that could be used to impersonate you"; do not commit them; gitignore the directory; they expire. [fetched] — [Source](https://playwright.dev/docs/auth)
- Claude in Chrome is designed not to see passwords/card data/one-time codes in protected fields, with a secure sign-in form in Claude Desktop; detection is imperfect. [fetched] — [Source](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely)
- secondhand-sync example: manual login in a dedicated local profile, no password storage, account identity check before any write. [fetched] — [Source](https://github.com/YongJin-Jo/secondhand-sync)

Idempotency, retries, duplicate-post prevention (mostly vendor/practitioner posts, all [search summary])
- Derive idempotency keys from the logical operation (e.g. run ID + step + action), not per attempt; keep them longer than the retry window — [PowerCode](https://powercodegroup.com/blog/ai-agent-idempotency/), [Cycles](https://runcycles.io/blog/retry-storms-and-idempotency-in-agent-budget-systems)
- A request can succeed while the response is lost, so a retry repeats the side effect — [Cycles](https://runcycles.io/blog/retry-storms-and-idempotency-in-agent-budget-systems)
- Without native key support, use read-before-write checks and durable operation records; protection is best-effort under concurrency — [arXiv 2608.02645](https://arxiv.org/pdf/2608.02645) (attribution from summary)
- A prompt such as "do not repeat yourself" cannot guarantee this; multi-system flows need per-step receipts and human review — [PowerCode](https://powercodegroup.com/blog/ai-agent-idempotency/)
- Pair idempotency with retry budgets; replaying a model call can take a different branch and orphan side effects — [Praesidia](https://praesidia.ai/blog/retry-idempotency-agent-workflows)

Audit and evaluation
- Anthropic computer-use practices: log full transcripts, capture a screenshot at every step, overlay predicted clicks for debugging; prune old screenshots and use prompt caching to control cost. [fetched] — [Source](https://claude.com/resources/articles/best-practices-for-computer-and-browser-use-with-claude)
- Anthropic evals guide (2026-01-09): start with 20-50 tasks from real failures; combine code-based, model-based and human graders; grade outcomes (does the record actually exist) rather than the agent's claim; use pass^k for consistency (75% per trial gives about 42% for 3 of 3). [fetched] — [Demystifying evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

### Inferences
- A marketplace agent's untrusted inputs include buyer chat messages and other users' listings (used for price research), not only web pages. Keep reply/negotiation agents separate from publish permissions.
- Auto mode's classifier is not the same as a business approval of the listing: publishing is not on the always-ask list, so the app must enforce its own approval gate.
- Attaching automation to the user's everyday logged-in browser via remote debugging (as in the GPTers example) conflicts with Anthropic's separate-profile advice.
- Listing quality evals can be: code checks (required fields, length limits, price range, category validity, no invented brand/size/condition vs. seller facts), LLM rubric calibrated against human ratings, and product metrics (edit rate before approval, rejection/removal rate, time to publish).

### Gaps
- No published listing-quality benchmark for Korean used-goods listings was found (research was not exhaustive).
- No official vendor guidance specifically on duplicate-post prevention for agents was found; idempotency sources are mostly non-authoritative.

## 5. Reliability and cost of browser / computer-use agents (2026)

### Takeaway
Headline desktop/web leaderboards look high (80-90%), but on live websites with real write actions measured success is far lower (roughly 25-60% depending on harness and strictness), at cents to several dollars per task. Unattended publishing through a generic agent is not reliable enough.

### Cited Findings
- ClawBench paper (arXiv 2604.08523v2, stamped 2026-07-20): 153 everyday write-heavy tasks (create listings is given as an example) on 144 live sites; the final submit request is intercepted and blocked. Best: Claude Sonnet 4.6 33.3%; then Qwen 3.5 26.1%, GLM-5 24.2%, Gemini 3 Flash 19.0%, Claude Haiku 4.5 18.3%, Gemini 3.1 Pro 9.8%, GPT-5.4 6.5%. Cost per task about $0.11 to $7.51 (Sonnet 4.6); GLM-5 $0.64. [fetched; first 100k characters only] — [Paper](https://arxiv.org/html/2604.08523v2)
- Failure modes in that paper: anti-bot/CAPTCHA walls, stopping before final submit, stuck at login/signup, wrong product variant, fabricated field values, loops on dynamic pages, timeouts, OTP/email verification gates. [fetched] — [Paper](https://arxiv.org/html/2604.08523v2)
- ClawBench repo (about 1.5k stars): newer V2 table (Hermes harness, 130 tasks) top claude-opus-4-7 at 44.6% lenient, 24.6% strict, 54.6% intercepted. Live leaderboard may differ. [fetched] — [Repo](https://github.com/reacher-z/ClawBench)
- A skill-distillation paper reports a ClawBench skill-free baseline of 50/152 (32.9%) vs. 104/152 (68.4%) with a distilled skill library [search summary] — [arXiv 2606.32014](https://arxiv.org/pdf/2606.32014)
- CUAWright paper, Online-Mind2Web (300 live-site tasks): GPT-5.4 60.4% partial / 23.8% strict at about $9.60 per task; another configuration 67.3% / 24.7% at about $5.30 [search summary] — [arXiv 2610.04116](https://arxiv.org/pdf/2610.04116)
- Leaderboard ceilings reported for 2026-11-24: OSWorld-Verified 90.19% (human 72.36%), WebArena 86.1% (human 78.24%); scaffold-dependent, third-party compilation [search summary] — [Source](https://benchmarkingagents.com/best-benchmarks-for-browser-agents/)

### Inferences
- Scripted deterministic automation for a known form, with the LLM used for drafting and as a diagnostic/fallback, should be far more reliable and cheaper than letting a general agent navigate each time. No head-to-head study for marketplace listing was found, so this is engineering judgment supported by the skill-library result.
- Measure your own per-platform publish success over repeated runs; public benchmarks do not transfer to a specific Korean app, and Korean-language or mobile-app-only flows were not covered by any benchmark found.
- CAPTCHA/OTP/verification screens should hand off to the user, not be worked around.

### Gaps
- No benchmark for marketplace listing specifically, Korean websites, or native mobile apps (relevant if a platform's selling flow is app-only).
- No per-listing cost figure for Claude in Chrome/Cowork subscription use.
- Newest models (Claude Opus 5 / Sonnet 5 / Fable 5) results on ClawBench were not seen.

## 6. Recommended reference pattern: photos -> draft -> review -> upload -> verify -> track

### Takeaway
Build a deterministic pipeline with a few LLM steps, a mandatory approval gate bound to the exact payload, per-platform upload adapters that default to human-submit, and a listing state machine with verify-before-retry.

### Cited Findings
- Approval bound to exact arguments, re-requested on change — [OpenAI](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals)
- Confirm before irreversible submit; screenshot each step; web content untrusted — [Anthropic](https://claude.com/resources/articles/best-practices-for-computer-and-browser-use-with-claude)
- Workflow for predictable tasks, agent only for open-ended ones — [Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
- Verify on the public page after posting — [marketplace-agent](https://github.com/thevfxsupervisor/marketplace-agent)
- Dry-run, explicit confirm, limit-1 canary, expiring plans, linked-ID-only updates, account check — [secondhand-sync](https://github.com/YongJin-Jo/secondhand-sync)
- Fill form and stop before final submit — [marketplace-skill](https://github.com/maverickmaltin/marketplace-skill)
- Draft for review, nothing live without seller approval — [eBay](https://www.ebayinc.com/stories/news/ebay-makes-selling-easier-with-a-new-camera-first-experience/)
- Grade by actual end state — [Anthropic evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

### Inferences
Proposed pattern (synthesis, not a published standard):
1. Intake: photos plus a few seller-provided facts (price or floor, condition, defects, trade method). Facts the model cannot see must come from the seller, never be invented.
2. Draft (LLM, single structured-output call per item): canonical listing JSON (title, description, category candidate, condition, price suggestion, tags) with "unsure" flags.
3. Validate (code): required fields, per-platform length/photo limits, category mapping table, prohibited-item screen, personal-info screen on text and photos.
4. Review (human): show the exact per-platform payload and photos; approval stored with a payload hash; any edit invalidates it.
5. Upload (adapter): official API where one exists; otherwise assisted manual (copy/share/prefill, user presses publish) as the default; browser automation only where terms permit, in a dedicated profile, user logs in, stop on CAPTCHA/OTP/unexpected screen.
6. Idempotency: key = item + platform + payload hash; persist state before acting. States: DRAFT -> APPROVED -> SUBMITTING -> VERIFYING -> LIVE | NEEDS_HUMAN | FAILED -> SOLD | DELISTED. After a timeout never re-submit blindly: first check "my listings" for the item.
7. Verify: read back the public listing (title, price, photo count), store URL/ID and screenshot; only then mark LIVE.
8. Track: cross-platform status so a sale on one triggers delist tasks on others (the dream-karrot "내리기 대기" queue is a real example).
9. Audit and evals: log payload, approver, timestamps, screenshots, errors; 20-50 real items as an eval set; track edit rate, publish success over repeated runs, duplicate count, removals/sanctions.
10. Start: MVP = steps 1-4 plus copy/share output (no platform automation), then add adapters one at a time after checking each platform's terms.

### Gaps
- No single published end-to-end standard for "AI listing upload" exists in the sources found.
- Legal review of each platform's current terms (당근, 번개장터, 후르츠패밀리) is still needed before any automated submission.
