# Enforcement evidence: do 당근, 번개장터, 후르츠패밀리, 중고나라 sanction accounts for automating listings? (research date 2026-12-29)

Tags: **[fetched]** = page opened through a summarizing fetch tool (spot-check exact wording before quoting). **[search summary]** = only a search tool's summary was seen; the page was not read. **[earlier note]** = taken from the earlier research folder `../중고마켓 자동 업로드 서비스 기술 조사/` (legal_precedents.md, platforms.md, agent_practices.md). **[older]** = evidence from before 2024.

Access limits that shape every gap below: namu.wiki, dcinside, lbox.kr, lfind.kr and medium.com returned HTTP 403 on fetch and were not worked around. www.daangn.com refused automated fetch in earlier research and was not retried. cs.kr.karrotmarket.com FAQ pages returned only a heading (body not rendered). greened.kr and consumernews.co.kr links redirected to an error page. No browser was used, nothing was logged into.

## Are there first-hand or credible reports of accounts sanctioned for automating listings?

### Takeaway
No first-hand or credible report was found, on any of the four platforms, of an individual sanctioned specifically for auto-posting or auto-bumping their own items with a macro, extension, Playwright/Selenium script or AI agent. This absence is not evidence of safety: the platforms' rules allow sanctions, sanction notices often give vague reasons, and the Korean community boards most likely to hold such reports could not be read.

### Cited Findings

Summary by platform

| Platform | Report of a sanction for posting automation | Closest evidence |
|---|---|---|
| 당근 | None found | Press statement: macro use by users judged professional sellers means permanent sanction |
| 번개장터 | None found | A macro vendor's own list of sanction triggers and a no-liability disclaimer (2020) |
| 중고나라 | None found | A macro vendor's warning about account and daily limits |
| 후르츠패밀리 | None found | Policy ban on duplicate posts; no macro wording found |

당근
- "전문업자로 판별된 이용자에 대해선 신고가 누적되거나 매크로(자동 반복 프로그램)를 활용할 경우 영구 제재한다." This is a stated rule, not a case report, and it is conditioned on first being judged a professional seller (2025-07-09). [fetched] — [뉴스1](https://www.news1.kr/it-science/general-it/5839502)
- Help-center wording: posting posts or comments by automated means such as macros without prior permission is classed as abuse, as is selling or distributing such programs. [search summary] — [당근 고객센터](https://www.daangn.com/wv/faqs?_fp=037e75f5365da1b1021b4d1a1588a72e&q=%EC%8B%A0%EA%B3%A0%2F%EC%B0%A8%EB%8B%A8)
- Business-profile policy as quoted by a marketing agency: "매크로 등 비정상적인 방식으로 비즈프로필을 대량으로 생성하거나 도배성 소식을 게시하는 경우". The article gives no enforcement example and says no "scheduled posting" ban wording exists (2026-10-26). This is about business-profile news, not used-goods listings. [fetched; secondary] — [ddoubleh](https://ddoubleh.com/blog/daangn-news-automation)

당근 sanctions for OTHER reasons (relevant because they hit ordinary personal sellers)
- A person who had sold used computers for over two years got a one-month suspension as a "전문업자" (2024-09-04). No automation was mentioned. Commenters' unofficial views: frequent electronics sales or repeating the same product can trigger it; one guessed a threshold of about five sales; one said a new account was suspended for professional selling after listing one computer. [fetched] — [클리앙](https://www.clien.net/service/board/park/18795752)
- False positives in AI screening: a new cosmetic was treated as a banned product (expiry date misread), and a shop URL posted to show reviews led to account suspension that 당근 later admitted was an error (2026-11-20). No macro involved. [fetched] — [컨슈머치](https://www.consumuch.com/news/articleView.html?idxno=79626)
- Off-platform solicitation: one user's 5-year restriction was later admitted to be wrongful; another's permanent suspension was lifted on appeal (2025-09-11). [fetched] — [컨슈머치](https://www.consumuch.com/news/articleView.html?idxno=76190)
- Linked accounts: a legal Q&A describes other accounts used on the same device being permanently suspended as the same person (cause was not automation; date not checked). [search summary] — [로톡](https://www.lawtalk.co.kr/qna/616356)
- Community wiki: posting the same sale twice, or deleting and re-posting an identical post, gets posts silently hidden with no notice. Community-edited, not official. [search summary; page refused fetch] — [나무위키](https://namu.wiki/w/%EB%8B%B9%EA%B7%BC(%ED%94%8C%EB%9E%AB%ED%8F%BC)/%EB%AC%B8%EC%A0%9C%EC%A0%90%20%EB%B0%8F%20%EB%B9%84%ED%8C%90)

번개장터
- A vendor of an auto-posting program (notice listed 2020-01-31) warns buyers: "멀티 계정 사용시 제재가능성 있음." / "동일글 2개이상 작성시 제재가능성 있음." / "글 본문이나 채팅등에 번개장터가 아닌 외부거래를 위한 링크나 내용이 입력되어 있는 경우 제재됨." / "반복적인 글 삭제,재등록 행위도 제재 사유가 된다고 함.(아직 제보는 1건 밖에 없음)" / "도배 등으로 인한 타 유저의 신고 누적으로 인해 24시간 게시글 차단 될 수 있음." / "타 유저의 신고 누적이나 알 수 없는 이유로 인해 최신순에서만 글이 노출될 수 있음." It does not report a sanction for using the program itself. [fetched; older] — [막로고 필독](https://macrogo.net/board_GGop08/48160)
- A user Q&A mentions a permanent suspension for "비정상 접속"; the cause (automation or not) is unknown. [search summary] — [아하](https://www.a-ha.io/questions/4299d4c68594439a9d37d20a925b29eb)

중고나라
- The vendor of a 중고나라 web auto-posting tool warns: "여러 계정 사용 시 중고나라 운영정책에 위배되지 않도록 확인이 필요합니다." and states per-account caps. No sanction case is given. [fetched] — [막로고](https://macrogo.net/board_eoqg95)
- Member terms 제31조 put technical and legal problems from third-party registration programs entirely on the seller. [earlier note; wording verified there] — [중고나라 이용약관](https://web.joongna.com/policy/terms)

후르츠패밀리
- Listing guide bans repeat registration of the same item and duplicate posts reusing the same photos or content. [earlier note] — [상품 등록 가이드](https://intercom.help/fruits-family-co/ko/articles/12049796-%EC%9A%B4%EC%98%81-%EC%A0%95%EC%B1%85-%EC%83%81%ED%92%88-%EB%93%B1%EB%A1%9D-%ED%91%9C%EC%8B%9C-%ED%8C%90%EB%A7%A4-%EA%B0%80%EC%9D%B4%EB%93%9C)
- Usage rules (2025-02-18) contain no macro, automation, bump or spam rule. [fetched] — [이용 수칙](https://intercom.help/fruits-family-co/ko/articles/6406972-%ED%9B%84%EB%A3%A8%EC%B8%A0-%EC%9D%B4%EC%9A%A9-%EC%88%98%EC%B9%99)

AI agents (피클, Meta Muse)
- 피클: Naver blocked logins from 2026-12-02, Coupang's rule applied from 12-04, Musinsa restricted it on 12-01. No user-account sanction is reported, and 당근 and 번개장터 are not mentioned (vendor-blog compilation). [fetched] — [Pebblous](https://blog.pebblous.ai/blog/pickle-ai-agent-platform-access-blocks/en/)
- A 2026-11-28 article on 피클 restrictions names no secondhand marketplace and no sanctioned user account. [fetched] — [바이라인](https://byline.network/2026/11/27_2918273/)
- No 당근 or 번개장터 AI-agent clause or block announcement surfaced, while other Korean services added such clauses in December 2026. [search summary] — [바이라인](https://byline.network/2026/12/03_3918374/)
- Meta Muse: no Korean secondhand-marketplace report found (Amazon and eBay blocks are in the earlier legal note).

Kept separate from posting automation
- Buying/monitoring macro: a 10-second page-refresh extension used 6–7 months on an unnamed secondhand site drew no warning or suspension. [fetched] — [로톡뉴스 2026-08-05](https://lawtalknews.co.kr/article/YQFUNGSJOL9V)
- Chat spam: 번개장터 policy bans 번개톡 and post flooding that disrupts others. [earlier note] — [운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)
- Scraping: covered by separate clauses (번개장터 약관 35조); no user-sanction report was searched for specifically. [earlier note] — [약관](https://terms.bunjang.co.kr/terms/service.html)

### Inferences
- At a few to a few dozen listings a month, the triggers with actual evidence behind them are content and behavior patterns (duplicates, delete-and-repost, external-contact wording, prohibited items, report accumulation, professional-seller classification). These apply with or without a tool; a tool raises risk when it produces those patterns.
- On 당근 the worst documented combination is "judged a professional seller" plus macro use. A personal seller can be misjudged as professional (클리앙 case), so "I am only an individual" is not a full safeguard.
- A sanction may not say that automation was the cause, so users may not know to report it as such. This is one possible reason for the silence; low usage and low enforcement are equally possible. The evidence cannot separate them.
- No source supports a numeric ban probability.

### Gaps
- No report at all for Playwright, Selenium, browser-extension or AI-agent posting on any of the four platforms.
- No platform publishes a count of accounts sanctioned for automation.
- dcinside and namu.wiki (the likeliest places for first-hand reports) refused fetch. Naver Cafe, 지식iN, 더쿠, app-store reviews and Chrome Web Store reviews of older tools were not effectively covered (kin.naver.com is not accessible to the search tool).

## Is there counter-evidence (automation without sanction, long-running tools, vendor disclaimers, issue trackers)?

### Takeaway
Paid auto-posting programs for 번개장터 and 중고나라 have been sold for years and were still being updated in December 2026, so they evidently function for some buyers. None publishes ban rates, at least one disclaims all account consequences, and no first-person "I auto-posted for months without sanction" account or comparable 당근 listing tool was found.

### Cited Findings
Long-running tools
- 막로고 번개장터 auto-poster: board posts date from 2019-11, pinned version label "26.12.17+", sold as 30/90/180-day subscriptions. [fetched] — [게시판](https://macrogo.net/board_GGop08)
- 막로고 중고나라 web auto-poster: manual posted 2024-11-16, same version label, and a bump ("위로올리기") tab added 2026-12-22. [fetched] — [게시판](https://macrogo.net/board_eoqg95)
- Its stated limits conflict between pages: "계정당 하루 최대 10개, 중복 상품글은 최대 3개" versus "하루에 30개까지 글 작성이 가능하며 중복글은 3개까지만 허용됩니다"; one web account at a time. [fetched] — [게시판](https://macrogo.net/board_eoqg95), [기본 사용방법](https://macrogo.net/board_eoqg95/373355)
- The same vendor's program list has no 당근 or 후르츠 poster. [fetched] — [macrogo.net](https://macrogo.net/)
- CKM sells a 번개장터 auto-poster/bumper: 50 per day / 1,000 per month, KRW 35,000 per 30 days; the page has no suspension warning or refund-on-ban term. [fetched] — [ckm-marketing](https://ckm-marketing.kr/20/?bmode=view&idx=17460256)
- 마케팅몬스터 sells a 번개장터 auto-poster, says it keeps adapting to logic changes; no mention of bans; positive buyer reviews dated 2025-08 to 2026-04 (on the seller's own page). [fetched] — [marketingmonster](https://marketingmonster.kr/product/%EB%B2%88%EA%B0%9C%EC%9E%A5%ED%84%B0-%EC%9E%90%EB%8F%99%EB%93%B1%EB%A1%9D%EA%B8%B0)
- Chrome extension "dowflow" (번개장터, 중고나라, 후르츠 and others): 23 users, updated 2026-12-28, no suspension disclaimer; says platform caps still apply ("번개장터 하루 50개·중고나라 하루 20개"). [fetched] — [Chrome Web Store](https://chromewebstore.google.com/detail/dowflow-%EB%B9%88%ED%8B%B0%EC%A7%80-%EC%9D%98%EB%A5%98-%ED%95%9C-%EB%B2%88%EC%97%90-%EC%98%AC%EB%A6%AC%EA%B8%B0/hdpbfjdhhifgjmibhdeackbkmekonfdf)
- A similar extension, TeddyRelist, has shut itself down; no reason given. Do not infer enforcement. [earlier note] — [Chrome Web Store](https://chromewebstore.google.com/detail/teddyrelist-%EB%8F%84%EC%9A%B0%EB%AF%B8/gnlpdbfaobmedhopbggckjkjgoekhndp)

Vendor disclaimers
- "프로그램 사용중 계정에 발생하는 어떠한 문제도 관여하지 않고 책임지지 않으며 이로 인한 환불,취소가 불가능함을 안내드립니다." [fetched; older] — [막로고 필독](https://macrogo.net/board_GGop08/48160)
- A Kmong 번개장터 automation gig: "사이트 정책이나 화면 변경에 따라 사용이 제한될 수 있습니다." No ban wording; 2 undated reviews. [fetched] — [크몽](https://kmong.com/gig/537169)

Open source
- secondhand-sync (Playwright, 번개장터 to 중고나라) has an empty issue list, so it carries no ban or breakage report either way. [fetched] — [GitHub API](https://api.github.com/repos/YongJin-Jo/secondhand-sync/issues?state=all&per_page=30)
- GitHub repository searches showed almost no Korean listing-automation projects: one 번개장터/카페24/중고나라 auto-uploader (0 stars, last push 2024-05-03). [fetched] — [search](https://api.github.com/search/repositories?q=%EB%B2%88%EA%B0%9C%EC%9E%A5%ED%84%B0+%EC%9E%90%EB%8F%99&per_page=30). For "당근마켓 자동" the single hit was a price collector, not a poster. [fetched] — [search](https://api.github.com/search/repositories?q=%EB%8B%B9%EA%B7%BC%EB%A7%88%EC%BC%93+%EC%9E%90%EB%8F%99&per_page=30)
- One Korean shop tool hands 번개장터 upload to a chat agent called "피클" and keeps 당근 manual; it reports neither sanctions nor run history. [earlier note] — [dream-karrot](https://github.com/jiwoncap1516-creator/dream-karrot)

### Inferences
- Continued sales are survivorship evidence only. They do not show what happens to individual accounts, and vendors have a reason not to advertise bans.
- The vendor warnings imply that, in that vendor's experience, sanctions followed what was posted and how often it was repeated more than the tool as such. The notice dates from 2020, before the platforms' current AI screening.
- The absence of a commercial 당근 lister in the places checked is consistent with 당근 being app-only and harder to automate, but the reason is not documented.

### Gaps
- No independent user account of long-term automated posting without sanction.
- The broad GitHub "bunjang" search (126 repositories) was only partly visible (first 19); issue trackers were not exhaustively searched.

## What have the platforms said publicly about detection?

### Takeaway
No platform has published how it detects posting automation. What is public: AI/ML screening plus user reports, monitoring of near-identical posts, abnormal login and transaction signals (번개장터), collection of device identifiers and IP for abuse prevention (번개장터), IP and behavior-based re-registration linking (중고나라), and reported blocking of rooted/emulator environments (당근).

### Cited Findings
당근
- Machine learning is used to progressively block exposure; near-identical posts appearing nationwide at once are intensively monitored (2025-07-09). [fetched] — [뉴스1](https://www.news1.kr/it-science/general-it/5839502)
- AI automated detection, continuous staff monitoring and user reports run in parallel; final sanctions go through human review (2026-11-20). [fetched] — [컨슈머치](https://www.consumuch.com/news/articleView.html?idxno=79626)
- Customer center says rooted and emulator environments are blocked. [search summary; fetch returned no body] — [당근 고객센터](https://cs.kr.karrotmarket.com/wv/faqs/8812)
- 당근페이 built a rule engine plus LLM for fraud detection. This concerns payments, not listing posts. [search summary; page refused fetch] — [당근 기술블로그](https://medium.com/daangn/%EB%8B%B9%EA%B7%BC%ED%8E%98%EC%9D%B4-ai-powered-fds%EB%A1%9C-%EA%B0%80%EB%8A%94-%EC%97%AC%EC%A0%95-%EB%A3%B0%EC%97%94%EC%A7%84%EA%B5%AC%EC%B6%95%EB%B6%80%ED%84%B0-llm-%EC%A0%81%EC%9A%A9%EA%B9%8C%EC%A7%80-725c3a1c388d)
- An LLM pipeline consumes post-creation events to classify categories (stated purpose is classification, not abuse detection). [search summary] — [당근 기술블로그](https://medium.com/daangn/2%EC%A1%B0-%ED%86%A0%ED%81%B0%EC%9D%84-%EC%B9%B4%ED%85%8C%EA%B3%A0%EB%A6%AC-%EB%B6%84%EB%A5%98%EC%97%90-%EC%93%B0%EB%A9%B4%EC%84%9C-%EC%95%8C%EA%B2%8C%EB%90%9C-%EA%B2%83%EB%93%A4-f619f1db6b7b)
- A user reported a permanent ban minutes after logging in, explained by support as resemblance to past fraud patterns. Personal report, unverified. [search summary] — [당근 마이너 갤러리](https://m.dcinside.com/board/carrotmarket/82893)

번개장터
- AI analyzes abnormal login patterns, abnormal transaction patterns and attempts to move to outside messengers, blocking risky accounts before reports; illegal traders get permanent restriction. [fetched] — [헤럴드경제](https://biz.heraldcorp.com/article/10958958)
- 2025 trust report: 43.3% of all violation actions were taken by AI before any user report (2026-05-29). No bot or automation figure. [fetched] — [서울경제](https://www.sedaily.com/article/20049598)
- Privacy policy (effective 2026-10-23): 접속IP, 접속로그, 서비스 이용기록, 기기정보 are generated automatically; "기기식별값(UDID), 디바이스 모델" are listed under 부정 이용 방지. [fetched] — [개인정보처리방침](https://terms.bunjang.co.kr/terms/privacy.html)
- Operating policy (2026-08-05): accumulated reports can trigger restriction; accounts with signs of abnormal activity may be locked until identity is verified. [fetched] — [운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)
- An older tech post describes in-image text (OCR) detection used for real-time abuse monitoring. [search summary; older, about 2020] — [번개장터 Growth & Tech](https://bgzt.co.kr/article/383)

중고나라
- Patented AI (announced 2026-12-24): links a new account to a sanctioned one using post characteristics, chat patterns, location and IP; scores users' behavior for risk; sanctions are warnings and use restrictions. A patent announcement; the article does not mention bots or macros. [fetched] — [파이낸셜뉴스](https://www.fnnews.com/news/202612240912295966)
- Cafe "카페클린" applies daily post limits and duplicate monitoring. [earlier note; secondary] — [네이트/파이낸셜뉴스 2025-01-15](https://m.news.nate.com/view/20250115n26864)

후르츠패밀리
- Operators judge from listing history, photos, chat and customer-service records. No technical detection statement found. [search summary] — [상품 등록 가이드](https://intercom.help/fruits-family-co/ko/articles/12049796-%EC%9A%B4%EC%98%81-%EC%A0%95%EC%B1%85-%EC%83%81%ED%92%88-%EB%93%B1%EB%A1%9D-%ED%91%9C%EC%8B%9C-%ED%8C%90%EB%A7%A4-%EA%B0%80%EC%9D%B4%EB%93%9C)

General context (not a marketplace statement)
- Conventional bot detection uses IP request volume, navigation/click speed and CAPTCHA; computer-use agents mimic human behavior, so attribution is difficult (industry sources quoted by a reporter). [fetched] — [바이라인](https://byline.network/2026/11/27_2918273/)

### Inferences
- Low volume avoids rate-type signals but not similarity (same photos/text reposted), content or environment checks.
- 당근 is app-only, so PC-based automation would likely need an emulator, which 당근 reportedly blocks. Whether 당근 detects Android accessibility-service or USB-driven automation on a real phone is unknown.
- Because device, IP and behavior are used to link accounts, a sanction may follow the person to a new account; creating a replacement account is not a fallback.

### Gaps
- Nothing found on detection of automation flags (webdriver, headless browser), request or TLS fingerprints, private-API client checks, or posting rate limits, for any platform.
- No relevant job posting about abuse or device fingerprinting was surfaced (당근 results were recommendation/ML infrastructure roles).
- 중고나라 privacy policy body and 당근 privacy policy were not read.

## What crackdowns and exact sanction conditions are public?

### Takeaway
The one published crackdown condition that names macros is 당근's permanent sanction for judged professional sellers who use them. 번개장터's policy text allows a 3/15/30-day ladder but also immediate or permanent restriction without it; the other crackdowns target fraud, off-platform solicitation, professional selling and duplicates.

### Cited Findings
- 당근 (2025-07-09): for-profit sellers who falsely list items at high prices elsewhere and sell cheaply, or mass-post identical/similar posts regardless of region, are targeted; once judged professional, accumulated reports or macro use mean permanent sanction. [fetched] — [뉴스1](https://www.news1.kr/it-science/general-it/5839502)
- 당근 sanctions range from hiding posts to full account restriction, maximum 5 years stated; a full restriction also blocks 당근페이 balance withdrawal (2025-09-11). [fetched] — [컨슈머치](https://www.consumuch.com/news/articleView.html?idxno=76190)
- 번개장터 operating policy 7: functions that can be restricted include 번개톡, 상품등록/수정, 구매 및 정산, UP하기. Ladder "1차: 게시글 삭제 및 3일 이용 제한", "2차: ... 15일", "3차: ... 30일 (추가 위반시 3차 제한 반복)", but "단계적 제한 없이 즉시 회원 자격 제한 등 강화된 조치가 적용될 수 있습니다." [fetched] — [운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)
- 번개장터 policy 8–9: membership may be revoked and the account permanently restricted for policy violations or for disrupting operations intentionally or negligently; rejoining may then be permanently restricted. The automated-access item reads "자동 접속 프로그램 등을 사용하는 등 정상적인 방법이 아닌 방법으로 서비스를 이용하여 회사의 정상적인 서비스를 방해하는 행위" and has no separate penalty of its own. [fetched] — [운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)
- 번개장터 professional-seller avoidance: 1차 가입 권고, 2차 3일, 3차 15일, 4차 30일, 5차 permanent sales restriction. [earlier note] — [운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)
- 중고나라: a 2026-06 policy revision reportedly allows permanent restriction without warning where fraud risk is judged. [search summary; article page did not load] — [녹색경제신문](https://www.greened.kr/news/articleView.html?idxno=358564)
- 후르츠패밀리: duplicate sign-up can mean permanent suspension on first detection; counterfeit/illegal items mean immediate post removal and account suspension. [fetched] — [이용 수칙](https://intercom.help/fruits-family-co/ko/articles/6406972-%ED%9B%84%EB%A3%A8%EC%B8%A0-%EC%9D%B4%EC%9A%A9-%EC%88%98%EC%B9%99)

### Inferences
- Every platform reserves enough discretion to sanction tool users without proving disruption; the 번개장터 "방해" wording narrows one policy item but 약관 9조①2 ("회사가 허용하지 않은 방법", earlier note) does not require disruption.
- The first-offence outcome is not guaranteed to be mild. Plan for the possibility of losing the account, sales history, reviews and pay balance access.

### Gaps
- No news report of a 2025–2026 crackdown aimed at personal-volume auto-posting on any of the four platforms.
- Official 당근 used-goods policy text (with sanction ladder) was not read. Read it by hand before relying on any 당근 statement above.

## What is the legal exposure for an individual automating only their own account?

### Takeaway
No Korean ruling or commentary specifically on a person auto-posting their own listings (by UI automation or private app API) was found. The newest close analogue, a Kakao T auto-accept macro, ended in an acquittal finalized by the Supreme Court on 2026-09-03 for the program's developer, but other macro cases produced convictions where false data was sent, protections were disabled or deception was used; platform sanctions apply regardless of criminal outcome.

### Cited Findings
New since the earlier legal note
- Kakao T macro (reads call data, taps accept through an external device when conditions match): 부산지법 서부지원 acquitted (2025-10), the appeal court dismissed the prosecution's appeal (2026-04), the Supreme Court dismissed the final appeal on 2026-09-03. The defendant is described as the developer here and as a distributor/seller in other coverage, not a driver-user. Grounds reported: insufficient evidence of a malicious program or actual system harm; the action resembled the driver's own tap; dispatch system not shown to be distorted. Kakao still applies three-strikes up to permanent suspension and says it may sue. [fetched] — [세계일보 2026-09-07](https://www.segye.com/newsView/20260907504542)
- Contrasting 2023 cases against macro sellers: 대구지법 (2023-04) fined a seller of a program that sent false information to the server; 광주지법 목포지원 (2023-06) fined a seller whose program disabled fair-dispatch and abnormal-signal blocking functions. These are sellers, not users. [fetched] — [머니투데이 2026-04-23](https://www.mt.co.kr/tech/2026/04/23/2026042311104834895)
- Ticket-macro cases: 의정부지법 reportedly sentenced a reseller who macro-booked 6,237 tickets to 1 year for obstruction of business by deception (위계). Resale for profit, unlike the present case. [search summary] — [로엘 칼럼](https://lawl.co.kr/brand/columnView.html?idx=1253)
- A lawyer's view on a personal 10-second refresh macro on a secondhand site: criminal complaint very unlikely because it resembles ordinary browsing and lacks intent to disrupt; civil and terms issues not analyzed. Buying macro, not posting. [fetched] — [로톡뉴스 2026-08-05](https://lawtalknews.co.kr/article/YQFUNGSJOL9V)

Private/unofficial app API
- A lawyer's column (2026-08-02): access rights are set by the provider and judged from protective measures and terms (2021도1533); captcha/authentication bypass falls much closer to 정보통신망법 48(4) than collecting open API data and has no settled precedent; the copyright reverse-analysis exception (저작권법 101조의4) is limited to interoperability and does not excuse terms violations or network-act issues. It does not analyze 업무방해 or contract liability. [fetched] — [법무법인 현도](https://hyundo.law/columns/%EB%82%B4-%EA%B8%B0%EA%B8%B0%EB%A5%BC-%EB%9C%AF%EB%8A%94-%EA%B2%83%EC%9D%80-%EC%A3%84%EA%B0%80-%EB%90%A0%EA%B9%8C-api-%EB%A6%AC%EB%B2%84%EC%8A%A4%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4%EB%A7%81%EC%9D%98-%EB%B2%95%EC%A0%81-%EC%A7%80%EB%8F%84)
- 서울남부지법 2025-09-10, 2023고단2214: automation using other people's accounts was treated as network intrusion. Not the own-account situation. [search summary; case pages refused fetch] — [lbox](https://lbox.kr/case/%EC%84%9C%EC%9A%B8%EB%82%A8%EB%B6%80%EC%A7%80%EB%B0%A9%EB%B2%95%EC%9B%90/2023%EA%B3%A0%EB%8B%A82214)
- 번개장터 policy also bans reverse engineering, decompiling and disassembly of the service. [earlier note] — [운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)

Already in the earlier legal note (not repeated): 2005도870 (delegated credentials), 2021도1533 (야놀자), 2017도16520 (macro not a "malicious program"; obstruction question left open). — [earlier note] [2005도870](https://www.nepla.ai/case/%EB%8C%80%EB%B2%95%EC%9B%90/2005%EB%8F%84870), [2021도1533](https://www.shinkim.com/kor/media/newsletter/1843), [2017도16520](https://www.lawtimes.co.kr/news/157994)

### Inferences
(Not legal advice; my reading of the above.)
- Own account, own items, human-scale volume, ordinary screen flow, no CAPTCHA/authentication bypass, no false data: criminal exposure looks low but untested. The realistic consequence is contractual (account sanction).
- A private app API is a weaker position than driving the normal screen: it is harder to describe as the user's own "tap", may require imitating app signatures or bypassing checks (closer to 48(4) and 위계), and on 번개장터 conflicts with the reverse-engineering ban.
- The Kakao T acquittal does not make macros lawful or permitted: it concerned a developer, a specific program and a failure of proof.
- Offering the tool to others changes the picture: the cases above mostly target makers and sellers of programs.

### Gaps
- No case or commentary on an account owner using a private API to post their own listings.
- No civil damages claim by a marketplace against an individual user for posting automation was found.
- Primary judgment texts for the Kakao T and ticket cases were not read; case numbers for the Kakao T case were not obtained.
