# Listing-creation routes on Korean secondhand marketplaces (당근 / 번개장터 / 후르츠패밀리 / 중고나라 / others), research date 2026-12-29

Verification tags used on findings:
- **[V]** = wording checked against the page text itself (downloaded or rendered on 2026-12-29).
- **[F]** = extracted by a fetch summarizer from the page. Spot-check exact wording before quoting it in a final report.
- **[S]** = search-result summary only. The page was not opened.
- **[2nd]** = secondary source (press, blog, wiki, third-party tool vendor).

Access note: `www.daangn.com` returned HTTP 403 to automated fetch (terms and FAQ pages). No attempt was made to get around it, so all 당근 policy wording below is secondary.

## Key Question 1: Is there an official public or partner API that can CREATE listings?

### Takeaway
No official API for creating C2C listings was found for any of the four Korean platforms. 번개장터 is the only one with a documented partner Open API, and its endpoint list covers catalog, product read/search, orders, points and webhooks, with no product create or update.

### Cited Findings

**번개장터**
- Bunjang Open API "describes Bunjang's API, allowing partners to use certain features of Bunjang." A signed contract and completed partner account are required; token issuance contact is partner_global@bunjang.co.kr. No fees are stated. [F] [Overview](https://api.bgzt.guide/doc-658619.md)
- Full endpoint list: Full/Segment Catalog Download, List Categories, List Brands, Get Product, Filter On-Sale Products, Search Products, Point (balance/charge/cancel), Order (create/confirm/get/list/cancel), Order Status webhook. **No create/register/update-product endpoint.** [F] [llms.txt index](https://api.bgzt.guide/llms.txt)
- Auth is a JWT (HS256) signed with an access key and secret key, valid 30 seconds. [F] [Authentication](https://api.bgzt.guide/doc-662202.md)
- Newest changelog entry seen was 2025/12/26 "Added Product Catalog"; order API production base URL is openapi.bunjang.co.kr. [S] [Changelog](https://api.bgzt.guide/doc-734325)

**당근**
- No public or partner listing-creation API was found. Searches run: "당근 API 개발자 센터 비즈프로필 MCP 당근 미니 파트너 매물 등록 연동 2026" and "당근 부동산 중개사 매물 연동 API 중고차 딜러 매물 일괄 등록 당근 정책 2026". Neither surfaced a developer center or listing integration.
- The one official machine interface found is the **당근 광고 MCP** (2026-09-16 article): works with Claude/ChatGPT, authenticates with a 당근비즈니스 account, no API key, used to view and analyze ad data only. Ad creation/editing is described as future work. It does not create used-goods listings. [F] [중앙이코노미뉴스](https://www.joongangenews.com/news/articleView.html?idxno=548412); [당근 비즈니스 소개](https://business.daangn.com/insights/b4ff5ccf-ed98-4784-a88d-686b9b358aae/%EB%8B%B9%EA%B7%BC-%EA%B4%91%EA%B3%A0-MCP-%EC%86%8C%EA%B0%9C) [S]

**후르츠패밀리**
- No API or developer program found. Checked: [terms](https://intercom.help/fruits-family-co/ko/articles/3683933-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80), [listing guide](https://intercom.help/fruits-family-co/ko/articles/12049796-%EC%9A%B4%EC%98%81-%EC%A0%95%EC%B1%85-%EC%83%81%ED%92%88-%EB%93%B1%EB%A1%9D-%ED%91%9C%EC%8B%9C-%ED%8C%90%EB%A7%A4-%EA%B0%80%EC%9D%B4%EB%93%9C), [sell page](https://fruitsfamily.com/sell), [how-to-list article](https://intercom.help/fruits-family-co/ko/articles/10574948-%ED%9B%84%EB%A3%A8%EC%B8%A0%EC%97%90%EC%84%9C-%EC%83%81%ED%92%88%EC%9D%84-%EB%93%B1%EB%A1%9D%ED%95%98%EB%8A%94-%EB%B0%A9%EB%B2%95), plus web search. None mentions an API. [F]

**중고나라**
- No listing API found in the [member terms](https://web.joongna.com/policy/terms) (effective 2026-11-13) [V], the [seller center terms](https://common.joongna.com/static/terms/Seller/TermsOfService/TermsOfService_v2.html) [F], or web searches. The only "API" mention seen in the member terms is for vehicle-owner verification through an outside partner. [V]
- The member terms explicitly contemplate third-party registration programs, only to disclaim liability (제31조): "판매자가 회사를 통하지 않고 제3의 외부업체의 프로그램을 이용하여 물품을 등록하는 경우 그 과정에서 유발되는 각종 기술적, 법적 문제에 대해 회사는 아무런 책임을 지지 아니하며 이로 인해 발생되는 모든 손해에 대해 판매자가 전적으로 부담합니다." [V] [중고나라 이용약관](https://web.joongna.com/policy/terms)

**Other notable routes**
- **네이버 카페 (hosts 중고나라 cafe):** a developer reported errors from the cafe write API, which indicates the API existed at the time of that report (date not captured). [S] [GitHub issue](https://github.com/naver/naveridlogin-API/issues/102). Current status, quota and terms could not be verified (developers.naver.com could not be fetched). Naver's **blog** write API closed 2020-05-06. [F][2nd] [한국IT산업뉴스, 2026-12-13](https://www.koreaiin.com/news/999879)
- **eBay (contrast case, not a Korean C2C app):** the official Sell Inventory API creates live listings (`publishOffer`, OAuth `sell.inventory` scope). [S] [eBay docs](https://developer.ebay.com/api-docs/sell/static/inventory/publishing-offers.html)

### Inferences
- The Bunjang Open API looks buy-side (global resellers sourcing and ordering Korean inventory): orders, pre-charged points and catalog download, no supply-side writes. The docs are hosted on api.bgzt.guide, not bunjang.co.kr; the bunjang.co.kr contact and openapi.bunjang.co.kr base URL suggest it is official.
- A service that "auto-uploads" to 당근/번개/후르츠/중고나라 cannot be built on official APIs today. It would need either a negotiated partnership or a user-in-the-loop design.

### Gaps
- Whether 번개장터 offers a private, unpublished supply-side API to large sellers. Would need direct contact.
- Whether 당근 offers private integrations for brokers or car dealers. None found publicly.
- Naver Cafe write API: current availability, daily quota, whether it can post to the 중고나라 cafe at all.

## Key Question 2: Official bulk-upload or business seller tools

### Takeaway
번개장터 (프로상점) is the clearest case of an official bulk-registration tool; 후르츠패밀리 and 중고나라 have pro/seller programs; no bulk tool was found for 당근.

### Cited Findings
- **번개장터 프로상점:** the seller center lists 상품 일괄등록, 상품 등록/조회/수정, 주문 관리, 정산 내역, 세금계산서. Joining and the monthly fee are free and non-business members can join. [S] [판매자센터](https://seller.bunjang.co.kr/proshop/subscribe) (page body is script-rendered; I could not read it directly)
- Fee: 6% sales fee except some categories such as books and tickets [S] [판매자센터](https://seller.bunjang.co.kr/proshop/subscribe); a news article reports 6–10% tiers for 프로상점 (date unclear) [S] [한국금융경제신문](https://www.kfenews.co.kr/news/articleView.html?idxno=644649). Figures conflict.
- Professional sellers **must** join (약관 제19조 ③): "...통신판매업자, 사업자 등 이윤 추구 목적으로 물품을 판매하는 전문 판매업자(이하 “전문 판매업자”)는 프로상점서비스에 필수적으로 가입해야만 합니다." [V] [번개장터 이용약관](https://terms.bunjang.co.kr/terms/service.html)
- A separate 프로상점 서비스 이용약관 applies (effective 2024-08-01). No API or bulk-upload clause was found in it by keyword search. [V] [프로상점 약관](https://terms.bunjang.co.kr/terms/proshop.html)
- **후르츠패밀리:** "전문 판매자(프로 상점)" sign-up exists; 재고/송장 관리 and similar pro features need "별도 입점 절차". No bulk upload mentioned. [F] [fruitsfamily.com/sell](https://fruitsfamily.com/sell)
- **중고나라:** 셀러 지원 센터 (sellers who buy 카페 게시 이용권), terms effective 2024-05-13 (may not be the latest) [F] [셀러 약관](https://common.joongna.com/static/terms/Seller/TermsOfService/TermsOfService_v2.html). 중고나라 커머스 lets 통신판매업자 "인증셀러" register and trade goods on the app and web (약관 제12조). [V] [이용약관](https://web.joongna.com/policy/terms)
- **당근:** business side is 비즈프로필; used-car and real-estate have dealer/broker flows. 당근 created separate 당근부동산 and 당근중고차 terms (reported 2026-09-29) covering brokers and 전문 딜러. [F] [전자신문](https://www.etnews.com/20260929000248)

### Inferences
- 번개 프로상점 bulk registration is a legitimate semi-automated route: the service could produce an upload file that the user submits in the seller center. This depends on the file format, which was not verified.

### Gaps
- Format, limits and eligibility of 번개 일괄등록 (Excel/CSV? images?).
- Whether 후르츠 pro shops or 중고나라 인증셀러 have any bulk import.

## Key Question 3: Can a listing be created from the web, or app only?

### Takeaway
번개장터 and 중고나라 support web listing; 후르츠 officially documents the app (a web form appears to exist at least for business accounts); 당근 used-goods listing is effectively app-only.

### Cited Findings
- **당근:** guides say sales posts can only be written in the mobile app; PC web (QR login from the app) is for search and chat. [S][2nd] [newage blog, 2026-06](https://newage.naturelove40.com/2026/06/carrot-pc.html); [insightoftrend](https://insightoftrend.com/%eb%8b%b9%ea%b7%bc%eb%a7%88%ec%bc%93-pc%eb%a1%9c-%ed%95%98%eb%8a%94-%eb%b2%95-l-pc%eb%b2%84%ec%a0%84-%ec%a0%91%ec%86%8d%eb%b0%a9%eb%b2%95%c2%b7%eb%8f%99%eb%84%a4%ec%9d%b8%ec%a6%9d%c2%b7%ec%b1%84/). Some other blogs disagree on photo upload from PC; no official statement found.
- **후르츠패밀리:** the official how-to describes only the app flow (up to 10 photos, then name/brand/category/condition, price and fee payer, shipping, "등록하기"). [F] [help article](https://intercom.help/fruits-family-co/ko/articles/10574948-%ED%9B%84%EB%A3%A8%EC%B8%A0%EC%97%90%EC%84%9C-%EC%83%81%ED%92%88%EC%9D%84-%EB%93%B1%EB%A1%9D%ED%95%98%EB%8A%94-%EB%B0%A9%EB%B2%95)
- A third-party Chrome extension says it fills listing forms on 번개장터, 중고나라, 후르츠패밀리, 카페24, 스마트스토어 using the existing Chrome login. [F][2nd] [dowflow, v0.19.41, updated 2026-12-28, 23 users](https://chromewebstore.google.com/detail/dowflow-%EB%B9%88%ED%8B%B0%EC%A7%80-%EC%9D%98%EB%A5%98-%ED%95%9C-%EB%B2%88%EC%97%90-%EC%98%AC%EB%A6%AC%EA%B8%B0/hdpbfjdhhifgjmibhdeackbkmekonfdf). An older description of TeddyRelist said 후르츠패밀리 (사업자 계정). [S][2nd] [TeddyRelist 도우미](https://chromewebstore.google.com/detail/teddyrelist-%EB%8F%84%EC%9A%B0%EB%AF%B8/gnlpdbfaobmedhopbggckjkjgoekhndp)
- **중고나라 cafe:** cafe integration requires linking accounts, and writing on the cafe product board is possible only through the single app-linked account (약관 제11–12조). Items registered may be auto-exposed to the 네이버 카페. [V] [이용약관](https://web.joongna.com/policy/terms)
- Since 2025-09-22, personal members' posts are written in the app and synced to the cafe; direct cafe posts are auto-deleted. [S][2nd] [나무위키](https://namu.wiki/w/%EC%A4%91%EA%B3%A0%EB%82%98%EB%9D%BC)

### Inferences
- Web listing forms on 번개/중고나라/후르츠 are what make browser-extension pre-fill possible. No comparable cross-posting tool seen lists 당근, consistent with 당근 being app-only.

### Gaps
- Exact official web listing URLs and any official statement on web vs app for 번개장터.
- Whether 후르츠 web listing is available to non-business accounts.

## Key Question 4: Terms/policy clauses on automation, crawling, third-party tools, bulk/repeat posting, account sharing; sanctions; enforcement

### Takeaway
None of the platforms permits unattended third-party posting. 번개장터 has the most explicit text (unapproved access methods, automated connection programs, automated data tools, no third-party account access); 후르츠 bans using the app other than in the guided way; 당근 reportedly has a similar clause and permanently bans macro use by professional sellers; 중고나라 member terms have no explicit automation ban but its seller-center terms do.

### Cited Findings

**번개장터 — 서비스 이용약관, effective 2026-12-20** [V] [terms.bunjang.co.kr/terms/service.html](https://terms.bunjang.co.kr/terms/service.html)
- 제9조 ① (restriction, suspension, termination) 2): "회사가 허용하지 않은 방법으로 서비스에 접근하거나 서비스를 이용하는 경우"
- 제9조 ① 4): "법령 또는 본 약관이 금지하거나 공서양속에 반하는 방법으로 서비스를 부정 이용하거나 회사의 업무를 방해하는 경우"
- 제9조 ②: company may reclaim benefits and delete the member's posts.
- 제35조 (last paragraph): the company does not permit "자동화된 도구(로봇, 스파이더, 스크립트, 스크래퍼, 크롤러 등) 내지 이에 준하는 일체의 방식을 활용하여 데이터를 수집, 복제, 저장, 배포, 출판, 분석, 색인화, 수정하거나, 이를 이용하여 파생저작물 등을 생성하는 행위" and also use for "기계학습, 인공지능모델 학습, 개발, 개선 또는 기타 데이터 마이닝 목적". This wording is already in the [2025-09-17 version](https://terms.bunjang.co.kr/terms/service-v5.1.html) [V], so it is not new in December 2026.
- 제33조: "회원은 회사의 사전 동의 없이 본 약관 및 ... 계약상의 지위, 권리·의무를 양도, 위임 또는 담보로 제공하는 등의 일체의 처분행위를 해서는 안 됩니다." 제35조 also bars transferring the service-use right to others.
- Caution: the older [v3.3 page (2022-05-11)](https://terms.bunjang.co.kr/terms/service-v3.3.html) still ranks in search and has none of this. Do not cite it as current.

**번개장터 — 서비스 운영정책, effective 2026-08-05** [V] [service-policy.html](https://terms.bunjang.co.kr/terms/service-policy.html) (numbered items, not 조)
- 항4 [서비스 일반]: "자동 접속 프로그램 등을 사용하는 등 정상적인 방법이 아닌 방법으로 서비스를 이용하여 회사의 정상적인 서비스를 방해하는 행위" (note the wording is tied to disrupting normal service)
- 항4 [계정 관련]: "회원 본인이 아닌 제3자에게 자신의 계정 접속 권한을 부여하는 행위"; "계정을 타인에게 판매·양도·대여하거나, 타인에게 그 이용을 허락 또는 이를 시도하는 행위"
- 항4 [서비스 일반]: "...게시글 또는 댓글 도배, 번개톡 도배 등 행위로 다른 회원의 서비스 이용을 방해하는 행위"; also reverse engineering/decompiling ("리버스엔지니어링, 디컴파일, 디스어셈블 및 기타 일체의 가공 행위를 통하여 서비스를 복제, 분해 또는 모방 기타 변형하는 행위") and copying service information without prior consent.
- 항4 [상품 관련]: "회사가 정한 상품 등록 양식 및 제한 범위를 위반해서 등록하는 행위"
- 항7–8: functions including 상품등록/수정 can be restricted; membership can be revoked and the account permanently restricted for violating terms or policy.

**당근**
- Terms reportedly prohibit "‘당근마켓이 안내하는 방법 이외의 다른 방법을 사용하여 당근마켓 서비스에 접근’하는 행위". No article number given. [F][2nd] [혁신의숲 report, 2025-04-09](https://www.innoforest.co.kr/report/347/AI%EC%8B%9C%EB%8C%80%EC%9D%98-%EB%8D%B0%EC%9D%B4%ED%84%B0-%ED%81%AC%EB%A1%A4%EB%A7%81-%EB%B2%95%EB%A5%A0%EC%A0%81-%EC%9F%81%EC%A0%90%EC%9D%80)
- 비즈프로필/동네업체 운영정책 (as quoted by a marketing blog, checked 2026-10): "매크로 등 비정상적인 방식으로 비즈프로필을 대량으로 생성하거나 도배성 소식을 게시하는 경우". No explicit ban on scheduled posting, but program-driven bursts may be judged abnormal at 당근's discretion. [F][2nd] [ddoubleh, 2026-10-26](https://ddoubleh.com/blog/daangn-news-automation)
- Enforcement: "전문업자로 판별된 이용자에 대해선 신고가 누적되거나 매크로(자동 반복 프로그램)를 활용할 경우 영구 제재한다." Nationwide near-identical posts are monitored and their exposure is progressively blocked. [F][2nd] [뉴스1, 2025-07-09](https://www.news1.kr/it-science/general-it/5839502)

**후르츠패밀리 — 이용약관 (제27조: applied from 2019-06-01; page dated 2025-01-13)** [F] [terms](https://intercom.help/fruits-family-co/ko/articles/3683933-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80)
- 제26조 ① 1: "'회사'가 안내하는 방법이 아닌 방법으로 앱을 사용하는 행위" → suspension or forced withdrawal
- 제26조 ① 5: "정상적인 서비스 이용으로 볼 수 없는 다량의 계정 생성 및 서비스 가입/탈퇴, 반복적 유사 활동"
- 제19조 ② 라: "과대·과장 광고(스팸성 홍보글, 도배행위 등)"; the company may delete content or strip membership without notice.
- 계정 보안 정책 3-5: "타인의 계정에 무단 로그인하거나, 판매자 정보를 도용하거나, 계정을 판매·양도·공유하는 행위는 엄격히 금지되며, 즉시 이용 정지 또는 수사의뢰 대상이 될 수 있습니다." [F] [계정 정책](https://intercom.help/fruits-family-co/ko/articles/11959261-%EC%9A%B4%EC%98%81-%EC%A0%95%EC%B1%85-%EA%B3%84%EC%A0%95-%EB%B3%B4%EC%95%88-%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4-%EC%A0%95%EC%B1%85)
- No clause naming 매크로/봇/크롤링 for listing was found (제20조 mentions "매크로기기" only as a prohibited trade item context).

**중고나라 — 이용약관, effective 2026-11-13** [V] [web.joongna.com/policy/terms](https://web.joongna.com/policy/terms)
- 제10조: account credentials are the member's responsibility and "이를 제3자가 이용하도록 해서는 안됩니다."
- 제20조 bans, among others: using information obtained through the service without prior consent; "회사가 제공하는 서비스를 이용하여 제3자에게 본인을 홍보할 기회를 제공하거나 제3자의 홍보를 대행하는 등의 방법으로 금전을 수수하거나 서비스를 이용할 권리를 양도하고 이를 대가로 금전을 수수하는 행위"; "불특정 다수의 회원을 대상으로 하여 광고 또는 선전을 게시하는 행위". **No explicit automation/macro/bot ban in 제20조.**
- 제14조: service use may be limited or stopped for 제20조 violations or disrupting operations.
- 제31조: third-party registration programs are at the seller's own risk (quoted in KQ1).
- **Seller center terms (paid cafe sellers), 제14조 ④:** bans accessing any company service with "에이전트(Agent), 로봇(Robot), 스크립트(Script), 스파이더(Spider), 스파이웨어(Spyware) 등의 자동화된 수단"; also heavy load and automated inflation of views/clicks. Sanctions: restriction or termination without fee refund (제9조, 제19조). [F]/[S] [셀러 약관](https://common.joongna.com/static/terms/Seller/TermsOfService/TermsOfService_v2.html)
- 2026-06 policy revision reportedly allows permanent restriction without warning when fraud risk is judged internally; AI-linked automatic sanctions. [S][2nd] [녹색경제신문](https://www.greened.kr/news/articleView.html?idxno=358564)

**네이버 (if posting to cafe)**
- A column says terms effective 2026-10-01 prohibit logging in or posting content by automated means without prior permission: "2026년 10월 1일 시행 약관은 사전 허락 없이 자동화 수단으로 로그인하거나 게시물을 게재하는 행위를 금지한다." [F][2nd] [한국IT산업뉴스](https://www.koreaiin.com/news/999879)

### Inferences
- A server-side design where the service holds users' credentials or sessions and posts for them conflicts directly with 번개 운영정책 (third-party account access) and with the account clauses of 후르츠 and 중고나라, in addition to the access-method clauses.
- A browser extension or on-device agent that fills forms in the user's own session avoids handing over credentials, but 번개 제9조①2 ("허용하지 않은 방법"), 후르츠 제26조①1 and the reported 당근 clause are broad enough to cover it. Treat it as a grey area where the user bears account risk, not as permitted.
- A paid "posting on your behalf" service should be checked by a lawyer against 중고나라 제20조's agency/paid-promotion wording.

### Gaps
- Official 당근 서비스 이용약관 and 중고거래 운영정책 text with article numbers (site refused automated fetch). Must be read manually.
- No reported enforcement or lawsuit against a specific cross-listing tool or AI agent on these platforms was found.

## Key Question 5: Rules that affect such a service (professional sellers, duplicates, limits, prohibited items)

### Takeaway
Professional-seller detection and duplicate-listing rules are the main traps: 당근 bans 전문판매업자 and hides duplicates; 번개 forces them into 프로상점; 후르츠 bans reusing the same photos/text for duplicate posts.

### Cited Findings

**번개장터** [V] [운영정책 2026-08-05](https://terms.bunjang.co.kr/terms/service-policy.html)
- 항5: avoiding 프로상점 while selling professionally is "서비스 부정 이용행위". Indicators include: 사업자/통신판매업 registrants; goods needing a permit; business-labelled sales; offline-store ads; repair/quote services; mobile subscription offers; 도매/대량 주문; 구매대행; bulk buy-in posts; "동일한 상품군의 상품을 계속적 반복적으로 다량 판매" or large stock/many sizes-colours; self-made goods; bulk rental; intangible services; other reasonable grounds.
- Sanction ladder: 1차 가입 권고, 2차 3일, 3차 15일, 4차 30일, 5차 영구 판매 활동 제한; can also lose membership without going through the steps.
- Restricted items include IDs, tobacco/alcohol, weapons, military gear, 대포폰, online service accounts, anything needing a permit.
- No numeric listing cap and no clause explicitly naming duplicate listings was found in the policy. Third-party tool vendor states a 50 listings/day platform limit. [F][2nd] [dowflow](https://chromewebstore.google.com/detail/dowflow-%EB%B9%88%ED%8B%B0%EC%A7%80-%EC%9D%98%EB%A5%98-%ED%95%9C-%EB%B2%88%EC%97%90-%EC%98%AC%EB%A6%AC%EA%B8%B0/hdpbfjdhhifgjmibhdeackbkmekonfdf)

**당근**
- "상업적인 거래를 목적으로 하는 전문판매업자분들의 판매는 제한하고 있어요." Duplicate posts of the same item (including re-creating after hide/delete) are not exposed. [S] [당근 고객센터 search](https://www.daangn.com/wv/faqs?q=%EC%9A%B4%EC%98%81%EC%A0%95%EC%B1%85&from_tag=true), [faqs/107](https://www.daangn.com/wv/faqs/107) (exact source page not confirmed)
- Users report being restricted as 전문판매업자 after ordinary personal sales, sometimes triggered by reports/user votes. [S][2nd] [소비자가 만드는 신문](https://www.consumernews.co.kr/news/articleView.html?idxno=643420); [클리앙](https://www.clien.net/service/board/park/18828394)
- Used cars: from late Feb 2026 당근 checks that the poster owns the car, otherwise requires identity verification. [S][2nd] [네이트 뉴스](https://news.nate.com/view/20260225n22623?isq=11000&mid=n0203)

**후르츠패밀리** [F] [상품 등록 가이드](https://intercom.help/fruits-family-co/ko/articles/12049796-%EC%9A%B4%EC%98%81-%EC%A0%95%EC%B1%85-%EC%83%81%ED%92%88-%EB%93%B1%EB%A1%9D-%ED%91%9C%EC%8B%9C-%ED%8C%90%EB%A7%A4-%EA%B0%80%EC%9D%B4%EB%93%9C)
- 3-3: "동일 상품을 반복 등록하거나, 같은 사진·내용을 활용한 중복 게시글 등록은 금지됩니다." Re-listing only if the original was deleted/sold or condition, price or contents changed. Sanctions: store hide, exposure limits, settlement hold.
- Minimum 3 photos (front, back, detail); size, measurements, material, brand, accessories required. One post per product.
- Prohibited: counterfeits, weapons, narcotics, 개인식별 서류, 디지털 계정, 랜덤박스/럭키박스; keyword variations count. Repeat violations escalate to 7-day listing suspension and account suspension/permanent ban.
- Rentals only for certified sellers with business registration and offline store; 해외직구대행 needs the matching business code.

**중고나라**
- 제31조: business sellers must file 통신판매업 신고 and ship within 3 business days; direct sales bypassing the platform can lead to removal. 제41조 bans false conclusion, category violations, forbidden keywords, html tags, IP/portrait infringement, etc. [V] [이용약관](https://web.joongna.com/policy/terms)
- Cafe "카페클린" (from 2024-10): daily post limits and duplicate monitoring; daily posts fell 71%, duplicates 52.5%. The limit number is not stated. [F][2nd] [네이트/파이낸셜뉴스, 2025-01-15](https://m.news.nate.com/view/20250115n26864)
- Third-party vendor states a 20 listings/day limit. [F][2nd] [dowflow](https://chromewebstore.google.com/detail/dowflow-%EB%B9%88%ED%8B%B0%EC%A7%80-%EC%9D%98%EB%A5%98-%ED%95%9C-%EB%B2%88%EC%97%90-%EC%98%AC%EB%A6%AC%EA%B8%B0/hdpbfjdhhifgjmibhdeackbkmekonfdf)
- AI glasses and ultra-small cameras restricted from listing (Nov 2026). [S][2nd] [네이트 뉴스](https://m.news.nate.com/view/20261118n15278)

### Inferences
- Cross-posting the same photos/text once per platform is not the "duplicate" these rules describe (which is within one platform), but re-upload or "bump by re-creating" features would break 후르츠 3-3 and 당근 exposure rules.
- Targeting high-volume sellers pushes users into 번개 프로상점 rules and makes them unfit for 당근.

### Gaps
- Official per-day listing limits for 번개장터 and 중고나라.
- 당근 official prohibited-items list and duplicate/bump rules (not opened).

## Key Question 6: Sanctioned share intent, deep link, URL scheme or pre-fill route

### Takeaway
No documented, sanctioned way to pre-fill a listing from a third-party app was found for any platform.

### Cited Findings
- Search for Bunjang/Karrot URL schemes and share-intent listing flows returned no official documentation. (Query: "번개장터 당근 딥링크 URL scheme 상품등록 화면 열기 bunjang:// karrot:// 공유 인텐트".)
- Bunjang Open API docs list no deep-link or pre-fill feature. [F] [llms.txt](https://api.bgzt.guide/llms.txt)
- Third-party pre-fill exists as browser extensions, not platform features. dowflow: fills photos, name, price, description; presses the register button only after the user chooses "모두 등록"; says platform limits still apply. [F][2nd] [dowflow](https://chromewebstore.google.com/detail/dowflow-%EB%B9%88%ED%8B%B0%EC%A7%80-%EC%9D%98%EB%A5%98-%ED%95%9C-%EB%B2%88%EC%97%90-%EC%98%AC%EB%A6%AC%EA%B8%B0/hdpbfjdhhifgjmibhdeackbkmekonfdf)
- TeddyRelist, a similar tool (번개, 중고나라, 후르츠, 카페24, 스마트스토어), has **shut down**: the extension (v1.7.38, 2026-12-28) says "이 확장 프로그램은 더는 동작하지 않아요" and removes its data and itself. No reason given. [F][2nd] [TeddyRelist 도우미](https://chromewebstore.google.com/detail/teddyrelist-%EB%8F%84%EC%9A%B0%EB%AF%B8/gnlpdbfaobmedhopbggckjkjgoekhndp). A search index still shows its old feature description, so do not rely on search snippets for it.

### Inferences
- The route with least platform-policy exposure is "prepare, then the user posts": generate title/description/price/category per platform, copy-to-clipboard and ordered image export, and let the user submit in the official app. This was not confirmed as permitted by any platform; it simply involves no automated access.

### Gaps
- Whether these apps accept Android/iOS share-sheet images into the write screen. Needs hands-on device testing.
- Why TeddyRelist ended (policy pressure vs. business reason). Unknown; do not speculate in the report.

## Key Question 7: Platforms' own AI listing features (up to December 2026)

### Takeaway
당근, 번개장터 and 중고나라 already offer in-app photo-to-listing AI, so "AI writes my listing" alone is not a differentiator; cross-platform management is the remaining gap. No such feature was found for 후르츠패밀리.

### Cited Findings
**당근**
- AI 글쓰기 (May 2025): upload photos, AI suggests product name, category, condition, description. [S] [바이라인네트워크, 2025-05-07](https://byline.network/2025/05/07_daangn/)
- 내 물건 가격 찾기 (2025): photograph an item, get an estimated price referencing completed trades, then continue to "AI로 판매 글쓰기". [S] [당근 보도자료](https://about.daangn.com/company/pr/archive/%EB%8B%B9%EA%B7%BC-ai-%EA%B8%B0%EB%B0%98-%EB%82%B4-%EB%AC%BC%EA%B1%B4-%EA%B0%80%EA%B2%A9-%EC%B0%BE%EA%B8%B0-%EA%B8%B0%EB%8A%A5-%EB%8F%84%EC%9E%85/) (launch date reported inconsistently)
- 여러 물건 글쓰기 (2025-10-24): up to 30 photos at once; AI splits them into separate drafts per item; user adds price and posts. [F] [겟뉴스](https://www.getnews.co.kr/news/articleView.html?idxno=845987)

**번개장터**
- AI 상품 등록, strengthened April 2026: analyzes images, identifies brand/product line, helps with description and price; auto-shows "AI가 찾은 최근 시세"; AI counterfeit and fraud detection also described. [F] [디지털데일리, 2026-05-29](https://www.ddaily.co.kr/page/view/2026052901002168299)
- Company figures: listings per user +42.3% (7 days before vs after use), March sign-ups' time to first listing 4→3 days, 85% found it helpful, 68% said time dropped noticeably. Methodology not disclosed. [F] [아시아경제, 2026-04-30](https://view.asiae.co.kr/article/2026043009084309812)

**중고나라**
- AI 상품 등록 opened to all sellers (2025-10-28): photo → title, category, description; multiple items in one photo recognized; over 60% of new sellers used it in about 3 months; registration time about 15% shorter. [S] [ZDNet Korea](https://zdnet.co.kr/view/?no=20251028162833); [디지털투데이](https://www.digitaltoday.co.kr/news/articleView.html?idxno=600212)
- AI 셀프검수 patent (2026-07-08): proposes condition grade and price and regenerates the post. A patent announcement, not confirmed as a shipped feature. [S] [전자신문](https://www.etnews.com/20260708000058)

### Inferences
- The user's idea overlaps strongly with single-platform AI writing. Possible differentiation: one capture → several platform-specific drafts, inventory and sold-status tracking across platforms, seller's own tone and history.

### Gaps
- Exact launch date of 번개 AI 등록 and AI 시세.
- No 후르츠패밀리 AI listing feature found (absence in search and help pages, not proof).

## Key Question 8: Recent changes (2025–2026): APIs, MCP, agent policies, anti-bot

### Takeaway
No marketplace announced a listing-creation API, listing MCP server or an AI-agent posting policy. The trend is more in-app AI, stronger AI-based abuse detection, and (at Naver) tighter bans on automated access.

### Cited Findings
- 2025-09-17: 번개 terms v5.1 already bans automated data tools and AI-training use. [V] [v5.1](https://terms.bunjang.co.kr/terms/service-v5.1.html)
- 2025-09-22: 중고나라 moves cafe sales posting to app-linked posting. [S][2nd] [나무위키](https://namu.wiki/w/%EC%A4%91%EA%B3%A0%EB%82%98%EB%9D%BC)
- 2026-06: 중고나라 policy revision allowing permanent restriction without warning for fraud risk. [S][2nd] [녹색경제신문](https://www.greened.kr/news/articleView.html?idxno=358564)
- 2026-08-05: 번개 operating policy and terms v5.2 take effect. [V] [policy](https://terms.bunjang.co.kr/terms/service-policy.html), [v5.2](https://terms.bunjang.co.kr/terms/service-v5.2.html)
- 2026-09: 당근 separates real-estate and used-car terms. [F] [전자신문](https://www.etnews.com/20260929000248)
- 2026-09-16: 당근 ads MCP (read/analysis only). [F] [중앙이코노미뉴스](https://www.joongangenews.com/news/articleView.html?idxno=548412)
- 2026-10-01: Naver terms reportedly ban automated login/posting without permission. [F][2nd] [한국IT산업뉴스](https://www.koreaiin.com/news/999879). Naver also restricts crawling of cafe posts. [S][2nd] [네이트 뉴스](https://news.nate.com/view/20260907n04220)
- 2026-11-13: new 중고나라 member terms take effect. [V] [이용약관](https://web.joongna.com/policy/terms)
- 2026-12-20: current 번개 terms take effect. [V] [service.html](https://terms.bunjang.co.kr/terms/service.html)
- 2026-12-24: 중고나라 announces AI fraud-detection patent that links re-created accounts via post traits, chat patterns and IP. [S][2nd] [파이낸셜뉴스](https://www.fnnews.com/news/202612240912295966)

### Inferences
- Platforms are investing in behavior-based detection, so unattended automation carries rising account-ban risk.

### Gaps
- No official anti-bot or AI-agent announcement from 당근, 번개, 후르츠 or 중고나라 was found.
- KREAM (catalog-based resale): its [agreement page](https://www.kream.co.kr/agreement) returned HTTP 500 twice, so automation clauses are unverified. Third-party macro gigs for KREAM are advertised on Kmong. [S][2nd] [kmong](https://kmong.com/gig/817516)

## Comparison table (all questions)

### Takeaway
No platform has an open listing-creation API or a sanctioned pre-fill route. 번개장터 offers the most official business tooling; 당근 is the hardest to integrate with.

### Cited Findings
Sources for each cell are in the sections above; main source per platform is linked in the header row.

| Item | [당근](https://www.news1.kr/it-science/general-it/5839502) | [번개장터](https://terms.bunjang.co.kr/terms/service.html) | [후르츠패밀리](https://intercom.help/fruits-family-co/ko/articles/3683933-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80) | [중고나라](https://web.joongna.com/policy/terms) |
|---|---|---|---|---|
| Public listing API | None found | None ([partner API](https://api.bgzt.guide/llms.txt): read + orders only) | None found | None found |
| Official bulk tool | None found | 프로상점 상품 일괄등록 [S] | Pro shop 입점; bulk not mentioned | 셀러/인증셀러 programs; bulk not found |
| Web listing | No (app; 2nd-hand sources) | Yes (inferred from 3rd-party tools/blog) | App documented; web form at least for business (inferred) | Yes (terms: 인증셀러 app+web; tools) |
| Explicit automation language | Access-method clause and macro rules (secondary) | Yes: 약관 9조①2, 35조; 정책 항4 | "안내하는 방법" clause 26조①1; no 매크로 wording for listing | Member terms: no explicit ban; seller terms 14조④ ban |
| Third-party account access | Not verified | Prohibited explicitly | 계정 공유 금지 | 제3자 이용 금지 (10조) |
| Professional sellers | Banned from 중고거래 [S] | Must use 프로상점 | Allowed; pro shop | Allowed; 통신판매업 신고 |
| Duplicates | Hidden from feed [S]; mass posts blocked | No explicit clause found; 도배 banned | Explicitly banned (3-3) | Monitored in cafe |
| Sanctioned pre-fill / deep link | None found | None found | None found | None found |
| Own AI listing | AI 글쓰기, 가격 찾기, 여러 물건 글쓰기 | AI 상품 등록 + AI 시세 | None found | AI 상품 등록 |

### Inferences
- Feasibility by approach (judgment, not a platform statement):
  1. Official API upload: not possible today (possible only via a future partnership).
  2. Drafting assistant where the user posts manually: feasible on all four, lowest risk.
  3. 번개 프로상점 bulk file for eligible sellers: feasible if the file format allows it (unverified).
  4. User-side browser extension that pre-fills web forms: technically demonstrated by third parties for 번개/중고나라/후르츠, but conflicts arguably with broad access-method clauses; not for 당근.
  5. Server-side bot with users' credentials, or unattended mobile automation: conflicts with the clauses quoted above and risks bans; not recommended.

### Gaps
- Before building, read by hand: 당근 이용약관/운영정책, 번개 프로상점 운영정책 and bulk-upload guide, and ask each platform (especially 번개 partner_global@bunjang.co.kr) about listing partnerships.
- Legal questions under Korean law (정보통신망법, 부정경쟁방지법, 개인정보보호법) were outside this note's scope.
