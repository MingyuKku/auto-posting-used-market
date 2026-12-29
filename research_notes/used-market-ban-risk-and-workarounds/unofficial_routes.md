# Unofficial auto-posting routes for 당근, 번개장터, 후르츠패밀리, 중고나라 (personal use, own account)

Research date: 2026-12-29. Markers:
- [fetched] = page opened, read through a summarizing fetch tool (re-check wording before quoting).
- [code] = source file text read directly on the web (nothing downloaded to run, nothing executed).
- [search summary] = only a search tool's summary; page not opened. A lead, not proof.
- [vendor claim] = the seller's own description; not independent evidence that it works.

Headline: **no route found has independent, first-hand evidence (success log, listing link, user review) of creating new listings on any of these platforms.** What exists is vendor pages, unrun-by-me source code, and app-store anecdotes about other actions (bumping).

## Q1. Browser extensions and scripts on the web versions

### Takeaway
Two Korean multi-platform extensions were found: **dowflow** (live, very new, 23 users, submits on the user's "모두 등록" click) and **TeddyRelist** (shut down 2026-12-24, five days ago). Neither auto-posts to 당근; general accounts cannot use the extension route on 후르츠패밀리.

### Cited Findings
dowflow
- Chrome extension plus web app for vintage-clothing sellers. Fills registration screens on 번개장터, 중고나라, 스마트스토어, 후르츠패밀리, 카페24; presses the register button only when the user presses "모두 등록" ("'모두 등록'을 누를 때만 등록 단추를 눌러요"). Uses the user's own Chrome login; does not take platform IDs/passwords; needs a dowflow account. 23 users, no ratings, no reviews, version 0.19.41, developer 리카티랩스 [fetched; vendor claim] — [Chrome Web Store](https://chromewebstore.google.com/detail/dowflow-%EB%B9%88%ED%8B%B0%EC%A7%80-%EC%9D%98%EB%A5%98-%ED%95%9C-%EB%B2%88%EC%97%90-%EC%98%AC%EB%A6%AC%EA%B8%B0/hdpbfjdhhifgjmibhdeackbkmekonfdf)
- Price: 10,000원 per platform per month (5 platforms 50,000원), VAT included, based on 1,000 new items a month; 15-day free trial per the store page. PC Chrome only for uploading. 당근 is listed as a "+1" platform where photos are sent to the phone and the user posts there. 후르츠패밀리 extension upload works for business accounts only; general accounts copy photos and text into the app. Stated daily limits: 번개장터 50, 중고나라 20. No mention of suspension risk on the landing page [fetched; vendor claim] — [dowflow.com](https://dowflow.com/)
- Terms (effective 2026-12-29): sanctions the seller receives for using the extension or breaking platform policy are the seller's responsibility; "플랫폼마다 약관에서 자동화 프로그램을 쓴 이용을 제한할 수 있고, 크롬 확장이 거기에 해당하는지는 각 플랫폼이 판단한다"; sellers may not modify the extension to evade security or automation detection [fetched] — [dowflow terms](https://dowflow.com/terms)
- Privacy policy (effective 2026-12-29, adds sold-post cleanup and automatic sale detection): platform addresses, passwords and cookies are not received; only per-platform login status and check time are stored (plus the 후르츠 account ID). Product text and photos are stored on Supabase and AWS Lightsail; AI features send data to Anthropic [fetched] — [dowflow privacy](https://dowflow.com/privacy)
- The store's data-practice disclosure lists "authentication information" among processed data; this may refer to the dowflow account and is not explained [fetched] — [Chrome Web Store](https://chromewebstore.google.com/detail/dowflow-%EB%B9%88%ED%8B%B0%EC%A7%80-%EC%9D%98%EB%A5%98-%ED%95%9C-%EB%B2%88%EC%97%90-%EC%98%AC%EB%A6%AC%EA%B8%B0/hdpbfjdhhifgjmibhdeackbkmekonfdf)

TeddyRelist
- Web service, Chrome extension and Android app all stopped working on 2026-12-24; users are told to delete them. No reason given [fetched] — [teddyrelist.com](https://teddyrelist.com/), [privacy page](https://teddyrelist.com/privacy)
- The extension used to fill listing screens on 번개장터, 중고나라, 후르츠패밀리, 카페24 and 스마트스토어 from data saved on the TeddyRelist site. The current version (1.7.38, updated 2026-12-28) only clears stored data and uninstalls itself [fetched] — [Chrome Web Store](https://chromewebstore.google.com/detail/teddyrelist-%EB%8F%84%EC%9A%B0%EB%AF%B8/gnlpdbfaobmedhopbggckjkjgoekhndp)
- Another search snippet of the same store page (apparently an older cached version) mentioned business accounts only for 후르츠패밀리 and an optional stop-before-submit setting [search summary] — [same page](https://chromewebstore.google.com/detail/teddyrelist-%EB%8F%84%EC%9A%B0%EB%AF%B8/gnlpdbfaobmedhopbggckjkjgoekhndp)

Other
- A 당근 **chat** macro (Windows/Mac executables, requires Chrome; latest release early December 2026) is distributed on GitHub as binaries only. It is not a posting tool, and its code cannot be inspected [fetched] — [daangn-macro-release](https://github.com/gyuminFuck/daangn-macro-release)

### Inferences
- dowflow is the closest off-the-shelf match for 번개장터 + 중고나라 (+ 후르츠 if the user has a business account). It is unproven: 23 users, no reviews, terms dated today.
- TeddyRelist's shutdown shows that a paid third-party route can vanish overnight. It also shows that an auto-updating extension is under the vendor's control: the code running inside the user's logged-in sessions can change without the user doing anything.
- An extension never needs the password, but it has the technical ability to act as the logged-in user on the sites it has permission for. "Doesn't read cookies" is a policy promise, not a technical limit I verified.

### Gaps
- Why TeddyRelist closed (platform demand, legal notice, business) is unknown. A 번개장터 terms revision took effect 2026-12-20, but nothing found links the two.
- What the TeddyRelist Android app did (for example whether it touched 당근) is not stated.
- dowflow's extension permissions and code were not inspected; no user report of it working or of an account being sanctioned.
- Store search was done through a web search tool, not the Chrome Web Store's own search; other extensions may exist.
- No Korean userscript (Tampermonkey/Greasyfork) for posting was found.

## Q2. Open-source GitHub projects: do they really submit?

### Takeaway
Only one inspected project contains code that actually presses the submit button: **YongJin-Jo/secondhand-sync**, and only on **중고나라** (copying from 번개장터). It has one commit, no stars and no evidence it was ever run successfully. The rest are read-only monitors, hand-off helpers, empty or stale.

### Cited Findings
- secondhand-sync, submit confirmed in code: `createProduct` opens `web.joongna.com/product/form?type=regist`, attaches images, fills fields, then `page.getByRole('button', { name: '판매하기', exact: true }).last().click()` and waits for the product or my-store URL; update presses "수정하기"; `--dry-run` returns before clicking [code] — [joongna.ts](https://raw.githubusercontent.com/YongJin-Jo/secondhand-sync/main/src/lib/platforms/joongna.ts)
- On the 번개장터 side the code collects listings, downloads images and can press "상품숨김"; no create function was seen in the function list / click calls [code, partial read] — [bunjang.ts](https://raw.githubusercontent.com/YongJin-Jo/secondhand-sync/main/src/lib/platforms/bunjang.ts)
- Runs a visible installed Chrome with a dedicated persistent profile; manual login; stops on login/extra-verification URLs; `--confirm` required; plans expire after 60 minutes; no automatic retry after failure [code] — [apply.ts](https://raw.githubusercontent.com/YongJin-Jo/secondhand-sync/main/src/apply.ts), [session.ts](https://raw.githubusercontent.com/YongJin-Jo/secondhand-sync/main/src/lib/session.ts)
- Created and last pushed 2026-10-19 (same minute), 0 stars, 0 issues [GitHub API] — [repo metadata](https://api.github.com/repos/YongJin-Jo/secondhand-sync). README has no test results and warns selectors may break; needs Node 22.18+ and Chrome [fetched] — [README](https://github.com/YongJin-Jo/secondhand-sync)
- dream-karrot: splits photos and writes text; 당근 is pasted by hand, 번개장터 is a request text pasted into a "피클" chat; no API call [code, earlier note] — [dream-karrot](https://github.com/jiwoncap1516-creator/dream-karrot)
- HyuniPark/VintageHourUploader, described as a 번개장터 upload automation, contains only a README; no code [fetched] — [repo](https://github.com/HyuniPark/VintageHourUploader)
- HolyWak/autouploadclient (번개장터, 카페24, 중고나라): a React front end that POSTs form data to `http://localhost:5000/write`; the server that would post is not in the repo; last push 2024-05 [code] — [Home.js](https://raw.githubusercontent.com/HolyWak/autouploadclient/HEAD/src/pages/home/Home.js), [repo](https://github.com/HolyWak/autouploadclient)
- 중고나라 cafe-era auto-writers, last pushed 2020 and 2023 (descriptions only, code not read; presumed stale) [GitHub API search] — [jeongtae/joonggonara-auto-writer](https://github.com/jeongtae/joonggonara-auto-writer), [gogoonbuntu/joonggonara_auto](https://github.com/gogoonbuntu/joonggonara_auto)
- Read-only tools (not posting): [sale_bot](https://github.com/junmohome92-code/sale_bot) (당근/중고나라/번개장터 alerts), [55fries](https://github.com/devuterian/55fries) (price guide) [fetched]
- Breakage history (read-only tool, same sites): used-market-notifier shipped v1.4.0 on 2026-12-24 to match the then-current structure of 당근, 번개장터 and 중고나라 [GitHub API release notes] — [v1.4.0](https://github.com/twbeatles/used-market-notifier/releases/tag/v1.4.0)

### Inferences
- secondhand-sync is a readable reference design for a self-built 번개장터→중고나라 mirror, not a working product to trust. Expect to repair selectors before first success.
- A self-owned local script is the lowest third-party credential exposure among automated routes: the session stays in a local profile folder. That folder is itself sensitive (anyone who copies it may be able to act as the user).

### Gaps
- No open-source project found that posts to 당근 or 후르츠패밀리, or creates listings on 번개장터.
- GitHub repository search matches names/descriptions, not all code; no code search was run.

## Q3. Unofficial / reverse-engineered APIs

### Takeaway
Read/search wrappers exist for 번개장터, 중고나라 and 당근; **no public library or project that creates a listing through an unofficial API was found** for any of the four.

### Cited Findings
- 번개장터's official Open API requires a partner contract and has no endpoint to create, update or delete a seller's listing [fetched, earlier note] — [API index](https://api.bgzt.guide/llms.txt)
- bunjang-mcp: MCP server for search and asking-price statistics over `api.bunjang.co.kr`; read-only [search summary] — [repo](https://github.com/LPFchan/bunjang-mcp)
- joongna-mcp: fetches and parses 중고나라's price-search page; read-only (from repo description, updated 2026-12-26) [GitHub API search] — [repo](https://github.com/LPFchan/joongna-mcp)
- GitHub repository searches for "bunjang upload", "bunjang auto", "daangn api post" returned zero results on 2026-12-29 [GitHub API] — [search API](https://api.github.com/search/repositories?q=bunjang+upload)
- A web search for 당근 reverse-engineered posting APIs returned only clones and scrapers [search summary]; one scraper example — [daangn-scraper](https://github.com/aitch-fan/daangn-scraper)

### Inferences
- Building a write client would mean capturing and replaying the apps' private requests. It is the route with the most breakage (no contract, signing/verification can change any release), the clearest "회사가 허용하지 않은 방법" exposure, and it requires handling raw session tokens. Not recommended; no usable starting point was found.

### Gaps
- Private repos, paid tools or closed communities may use such APIs; vendor macro pages do not say how they submit.
- No published breakage history for unofficial write APIs (none found to have a history).

## Q4. Native app automation (Android, iOS, emulators)

### Takeaway
This is the only self-built way to automate 당근 (posting is app-based), and no public, working example of automated 당근 posting was found. Android can technically drive apps (accessibility macros, ADB/Appium); iOS has no app-to-app automation and only workarounds with heavy limits.

### Cited Findings
당근 surface
- A June 2026 blog says the official 당근 web version cannot create new used-goods posts (search and continuing chats only) and suggests emulators for PC writing [search summary] — [itcollectors](https://itcollectors.com/%EB%8B%B9%EA%B7%BC%EB%A7%88%EC%BC%93-pc-%EB%B2%84%EC%A0%84/)
- 당근 has a help page titled "비정상적인 환경에서 당근 앱을 실행할 수 없어요" (title only; body not read, the help center refused automated fetches in earlier research) [search summary] — [당근 FAQ](https://www.daangn.com/wv/faqs/8812). A community post reports Nox and BlueStacks refused at the first verification step (date unknown) [search summary] — [todaysppc](http://m.todaysppc.com/renewal/view.php?id=free&page=5&sn1=&divpage=91&sn=on&ss=on&sc=on&select_arrange=headnum&desc=asc&no=474108)

Android
- Appium driving the 당근 Android app on a real phone has been used to **collect** search results (not to post) [search summary] — [sesac-final-proj/crawler](https://github.com/sesac-final-proj/crawler)
- Tasker/AutoInput and MacroDroid rely on the accessibility service for UI interaction. A change spotted in a Canary build would block/revoke accessibility permission for non-accessibility tools when Advanced Protection Mode is on [search summary; rollout unconfirmed] — [Android Headlines](https://www.androidheadlines.com/2026/02/android-advanced-protection-accessibility-api-restrictions-customization-automation.html)
- Google Play does not allow the Accessibility API for apps that autonomously initiate, plan and execute actions (matters for store distribution, not for a private macro) [fetched, earlier note] — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/16558241?hl=en)
- Gemini screen automation's reported app list does not include 당근 [search summary, earlier note] — [SammyGuru](https://sammyguru.com/gemini-task-automation-apps-list/)

iOS
- Apps must be self-contained and may not change other apps' functionality [fetched, earlier note] — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- Voice Control custom commands can record a custom gesture or a series of commands and replay them with one phrase [search summary] — [Apple Support](https://support.apple.com/en-us/118275)
- Mac-side AI agents can operate an iPhone through the iPhone Mirroring window (reported for a ChatGPT "Skydive" agent; article returned 403 and was not read) [search summary] — [Yahoo Tech](https://tech.yahoo.com/ai/chatgpt/articles/iphone-mirroring-lets-chatgpts-skydive-013600206.html). Community projects read the mirrored screen with OCR; reported limits: phone must be locked and nearby, Face ID/passcode screens cannot be handled, no multi-touch [search summary] — [note.com write-up](https://note.com/gensnotes/n/n5c19e534318e?hl=en), [zeptap](https://zeptap.com/blog/ai-agent-real-iphone)

### Inferences
| Variant | Setup | Posting autonomy | Fragility | Notes |
|---|---|---|---|---|
| MacroDroid / Tasker+AutoInput | Spare or daily Android phone, accessibility permission, no PC | Can be full or stop before the final button | High (UI, popups, photo picker order, app updates) | Cheapest Android option |
| ADB / uiautomator / Appium | PC + Android phone with developer mode | Full or stop before final | High | Developer-grade setup; enabling debugging lowers device security |
| Emulator | PC only | Same | High | 당근 apparently refuses some abnormal environments; neighborhood verification is another barrier. Not recommended |
| iPhone Voice Control gestures | iPhone only | Voice-triggered replay | Very high (fixed positions) | Practically not suited to variable photos and text |
| Mac + iPhone Mirroring + agent | Mac, iPhone, agent subscription | Agent clicks, user supervises | High, slow | Untested for these apps |
- For 당근 a share/copy helper (phone clipboard and photo album, user taps through) gets most of the time saving with none of the automation exposure. dowflow itself does only this for 당근.

### Gaps
- No report of anyone posting to 당근 (or the others) via Android macros, ADB or Appium, and none of being suspended for it. Absence is not evidence of safety.
- Whether the 당근 or 번개장터 apps detect active accessibility services or debugging was not found (and should not be probed with the user's real account without accepting the loss of it).
- Whether 당근/번개장터 accept shared photos into the writing screen remains untested.

## Q5. AI agents that click on the user's behalf

### Takeaway
**No verified report of any agent creating a new listing on 당근, 번개장터, 후르츠패밀리 or 중고나라.** The strongest signal is one 피클 app review about bumping (UP) an existing 번개장터 item daily.

### Cited Findings
피클 (Pickle)
- App Store review (11-15): "매일 아침마다 번X장터 상품 UP 체험권 써야하는데 피클한테 시켜놓으니깐 이거많큼 편한게 없습니다" (bumping, not new listing) [fetched] — [reviews](https://apps.apple.com/kr/app/6795790129?see-all=reviews&platform=iphone)
- A three-week user (2026-12-03) uses it to watch 당근/중고나라/번개장터 listings, not to sell; notes external posting can be set to require confirmation [fetched] — [Clien](https://www.clien.net/service/board/cm_ai/19301748)
- It acts in its own cloud browser on the company's servers, keeps passwords in a vault, and hands CAPTCHA/PASS/payment approval to the user [fetched, earlier note] — [digitalmarketer guide](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide)
- Naver, Kakao and others have blocked it; 당근/번개장터/중고나라 are not mentioned [fetched] — [NewDaily 2026-12-16](https://biz.newdaily.co.kr/site/data/html/2026/12/16/2026121650154.html); Coupang and Naver restrictions — [Byline 2026-12-03](https://byline.network/2026/12/03_3918374/) [search summary]

Others
- Meta Muse posts to Facebook Marketplace and, via an official connector, lists on Japan's Mercari; no Korean used-market support found [fetched, earlier note] — [Mercari notice](https://jp-news.mercari.com/info/56334)
- Claude in Chrome shares the user's logged-in browser and can submit forms after permission; no Korean marketplace listing report found [fetched, earlier note] — [permissions guide](https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide)
- On live-site write tasks (including creating listings as an example category), the best model in ClawBench's original table succeeded 33.3% of the time; newer setups remain well under full reliability [fetched, earlier note] — [ClawBench](https://arxiv.org/html/2604.08523v2)

### Inferences
| Agent | Can reach | Autonomy | Setup | Cost | Credential exposure | Detection/blocking |
|---|---|---|---|---|---|---|
| 피클 | Web versions of 번개장터/중고나라 plausibly; 당근 posting unlikely without a web form | Chat request, occasional hand-off | iPhone/Android (PC app too) | Free in Korea with daily limit (earlier note) | Login held by a third party, used from its servers | Highest among agents: already a blocking target elsewhere |
| Claude in Chrome / computer use | Web versions | Agent fills; can ask before submit | PC Chrome + paid plan | Subscription | Stays in own browser | Lower IP mismatch, but still automated interaction |
| Muse / ChatGPT dots etc. | Cloud browser; same web-only limit | Approval-based | App | Free/paid | Third-party cloud session | Same class as 피클 |
- Agents are the easiest way to **try** (no code), and a poor way to rely on: non-deterministic, so they can post wrong prices or duplicates. Require confirmation before submit.
- The "피클" in dream-karrot is probably the Pickle app but that is unconfirmed, and the repo offers no proof the upload succeeded.

### Gaps
- No report for ChatGPT agent, Muse, Claude in Chrome, Gemini or others creating a listing on the four platforms. Settling it needs a supervised test by the user with one real item.

## Q6. Paid macros, freelancers, sanctioned and outsourcing alternatives

### Takeaway
A grey market sells 번개장터 auto-registration (from 35,000원 a month to about 400,000원 one-off plus monthly), mostly Windows-only with no suspension warning. There are also sanctioned paths that reduce the need for hacks: 번개장터 프로상점 bulk registration, 중고나라's cafe-to-app linkage, and consignment services.

### Cited Findings
Paid macros / freelancers (all [vendor claim]; none is evidence the tool works today)
- CKM "번개장터 자동 업로드 프로그램": uploads listings and UP; Windows 10+ 64-bit only; 35,000원/30 days, 94,500원/90 days; states 50 listings/day, 1,000/month; no suspension or refund warning; no update date [fetched] — [ckm-marketing](https://ckm-marketing.kr/20/?bmode=view&idx=17460256)
- Marketing Monster 번개장터 auto-registrar: 399,000원 excl. VAT plus 30,000원/month maintenance; user **enters their 번개장터 account credentials into the program**; features include delete-and-repost to stay on page 1; Windows; one PC; page dated 2026-10-29; no suspension warning; no change-of-mind refund after install [fetched] — [marketingmonster](https://marketingmonster.kr/product/%EB%B2%88%EA%B0%9C%EC%9E%A5%ED%84%B0-%EC%9E%90%EB%8F%99%EB%93%B1%EB%A1%9D%EA%B8%B0)
- Kmong custom build (BotMaker): Excel-to-번개장터 registration with images; user does login/verification; warns use may be limited by site policy or screen changes; 2 reviews 5.0; base price not shown [fetched] — [gig 537169](https://kmong.com/gig/537169)
- Kmong custom build covering 당근, 중고나라 or 번개장터 (one platform per base package); 4 reviews 5.0; no sanction warning; price not shown [fetched] — [gig 534811](https://kmong.com/gig/534811)
- Kmong's 2026-09-11 notice says making/using a macro is not itself illegal, but restricts using macros to get around a service's rules (context mainly ticketing/reservations) and warns of possible legal exposure [fetched] — [Kmong notice](https://kmong.com/support/customer-center/posts/801)
- A 당근 multi-account tool listing seen in search results (gig 769349) returned 404 on 2026-12-29 [fetched error]; a 당근 chat auto-reply/mass-message macro is advertised [search summary] — [gig 706654](https://kmong.com/gig/706654)

Sanctioned or semi-sanctioned alternatives
- 번개장터 프로상점: free for any member, business registration not required; features include 상품 일괄등록; category commissions apply (third-party guides cite 6-10% vs 6% for ordinary shops) [search summary; pages are JS-rendered and could not be read] — [FAQ 11/539](https://help.bunjang.co.kr/faq/11/539), [판매자센터](https://seller.bunjang.co.kr/proshop/intro)
- 중고나라 officially auto-registers a member's Naver-cafe sale posts into the app after linking the accounts in the app (posts made after linking only; one account) [fetched] — [중고나라 FAQ](https://web.joongna.com/contents/1197)
- 후르츠패밀리 offers PC web upload to registered business sellers [fetched, earlier note] — [help](https://intercom.help/fruits-family-co/ko/articles/11536492)
- Consignment (sells on the operator's own marketplace, not on your 당근/번개장터 account): 무신사 USED announced a flat 15% commission in Feb 2026, while its request page showed 12% plus a 7,000원 processing fee (conflict) [search summary] — [newsroom](https://newsroom.musinsa.com/newsroom-menu/2026-0213), [request page](https://www.musinsa.com/used/sell-request); luxury consignment at 구구스 with tiered fees [search summary] — [구구스](https://www.gugus.co.kr/service/viewConsignmentSale)

### Inferences
- Credential-taking desktop macros are the worst security option: unknown Windows binaries holding the marketplace password (which also guards money/payout features).
- Delete-and-repost "top exposure" features are spam behavior by design and the likeliest to get an account restricted, independent of whether automation is detected.
- Before building anything for 번개장터, check 프로상점 일괄등록 in the user's own seller center: if it covers used personal items, it removes the main 번개장터 risk. Check commission and any business/tax implications first.

### Gaps
- How 프로상점 bulk registration actually works (format, photo upload, eligibility of general used goods, daily cap) was not verified.
- No independent buyer review of any macro found. Kmong offers for 후르츠패밀리 were not found.
- No Korean "I list your items on your own 당근/번개장터 account for a fee" agency was verified; handing over the account would carry its own takeover and terms risk.

## Q7. Route comparison: platform reach, autonomy, risk

### Takeaway
For a personal tool: 번개장터 and 중고나라 can plausibly be semi-automated through their web forms; 후르츠패밀리 only for business accounts on PC web; 당근 only by app automation (high effort, high risk) or a manual copy/share helper. None of the automated routes is "allowed", so the account can be restricted.

### Cited Findings
- 번개장터 service terms effective 2026-12-20, Article 9(1) item 2, allow restricting use when a member accesses or uses the service "회사가 허용하지 않은 방법으로"; item 6 covers conduct banned by operating policies [fetched] — [이용약관](https://terms.bunjang.co.kr/terms/service.html)
- 번개장터 operating policy (effective 2026-08-05) bans non-normal use such as automatic-access programs in a clause about disrupting normal service; feature restrictions escalate and permanent removal is possible [fetched, earlier note] — [운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)
- 당근 prohibits registering posts by automated means without prior permission, up to permanent restriction [search summary, earlier note; page returned 403] — [당근 고객센터](https://www.daangn.com/wv/faqs?q=%EC%9A%B4%EC%98%81%EC%A0%95%EC%B1%85&from_tag=true)
- 후르츠패밀리 terms prohibit using the app by methods other than those the company guides [search summary, earlier note; possibly outdated] — [이용약관](https://intercom.help/fruits-family-co/ko/articles/3683933)
- 중고나라 and 번개장터 daily caps as stated by a vendor: 20 and 50 [vendor claim] — [dowflow](https://dowflow.com/)

### Inferences
All ratings below are my judgment; no sanction statistics exist for any route.

| Route | 당근 | 번장 | 후르츠 | 중고나라 | Tap needed | Proof it works now | Setup | Upkeep | Detection exposure | Money | Third-party credential risk |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Own copy/share helper (manual publish) | yes | yes | yes | yes | Several per item | Ordinary app use (share targets untested) | Phone | Very low | None beyond normal use | LLM fees | None |
| Own fill-only extension, user presses publish | no | likely | business only | likely | 1+ per item | Not built; dowflow claims the technique | PC Chrome | Medium-high | Low to moderate | Free | None |
| dowflow | copy only | yes* | business only* | yes* | 1 ("모두 등록") | *Vendor claim; 23 users | PC Chrome | Vendor's | Moderate | 10,000원/platform/month | Session use by vendor code; no password |
| Own Playwright script (secondhand-sync style) | no | not implemented | business web, unbuilt | code submits, run unverified | Run/confirm command | Code only | PC, Node, Chrome | High | Moderate (automation-controlled browser) | Free | Local session folder only |
| Android macro / Appium | technically possible | possible | possible | possible | 0-1 | None found | Android (+PC for Appium) | Very high | Moderate to high, unknown | Free to low | None if self-built |
| Emulator | likely blocked | unknown | unknown | unknown | 0-1 | None found | PC | Very high | High | Free | None |
| AI agent, own browser | no web form | unverified | unverified | unverified | Approvals | None for new listings | PC + subscription | Low code, high supervision | Moderate | Subscription | Low |
| Cloud agent (피클 etc.) | unverified | UP only (1 review) | unverified | unverified | Approvals/verification | 1 anecdote, not a new listing | Phone | Low | High (server-side login) | Free/limited | High (credentials held) |
| Unofficial write API | none found | none found | none found | none found | 0 | None | Developer | Extreme | High | Free | Token handling |
| Vendor macro (Windows) | custom only | advertised | not found | advertised | 0 | Vendor claim | Windows PC | Vendor's | High (bulk, repost) | 35,000원/month to 399,000원+ | Very high (password into program) |

Suggested order for this user (my recommendation, not a finding):
1. Build the draft generator and a copy/share hand-off first; it works on all four and risks nothing extra.
2. For 번개장터/중고나라, add form-filling on the web versions with the user pressing publish; keep it to own items, one at a time, well under stated caps, no delete-and-repost, no bulk UP, stop on any verification screen. This lowers, but does not remove, the chance of restriction.
3. Check 프로상점 bulk registration and the 중고나라 cafe linkage before automating those two.
4. Keep 당근 manual. If the user still wants to experiment with Android automation, treat the account as at risk; neighborhood verification and trading history make it the hardest to replace.
5. Do not give the marketplace password to any macro, agent or service.

### Gaps
- No first-hand report, positive or negative, of sanctions for personal low-volume form-filling on any of the four platforms. "Nobody reported it" must not be read as "safe".
- Whether an ordinary (non-business) 번개장터 account can use PC web registration was not confirmed on an official page (vendor tools imply a web registration screen exists).
- Current 당근, 후르츠패밀리 and 중고나라 terms texts were not re-read in this pass (당근 refuses automated fetch; the 후르츠 terms page failed with redirects).
