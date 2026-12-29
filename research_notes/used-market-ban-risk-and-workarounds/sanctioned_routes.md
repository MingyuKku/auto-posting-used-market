# Sanctioned and semi-sanctioned routes to get listings onto 번개장터, 당근, 후르츠패밀리, 중고나라 (individual seller, personal volume), research date 2026-12-29

Verification tags (same scheme as the earlier notes):
- **[V]** = wording checked against page text downloaded today.
- **[F]** = extracted by a fetch summarizer from the page. Spot-check exact wording before quoting.
- **[S]** = search-result summary only. The page was not opened or could not be read.
- **[2nd]** = secondary source (press, blog, wiki, vendor).
- **[prior]** = taken from the earlier notes (`research_notes/중고마켓 자동 업로드 서비스 기술 조사/platforms.md`), not re-read today.

Access limits: help.bunjang.co.kr and seller.bunjang.co.kr are script-rendered (empty HTML shell), so their content is search-summary only. help.joonggonara.co.kr returned HTTP 403 (not retried). fruitsfamily.com returned 403 for its app-link files. www.daangn.com was not requested (it refused automated fetch in the earlier research). No login, form, browser automation or contact was used.

## Overall inventory: which routes exist

### Takeaway
"Automatic posting" is not wholly impossible: there are official batch or near-batch routes (번개 프로상점 일괄등록, 당근 여러 물건 글쓰기, a one-time 후르츠 shop import), but none is a repeatable, hands-off pipeline to all four platforms. Two other routes have just closed (중고나라 인증셀러 commerce ends 2026-12-31; 번개 위탁판매 stopped new requests on 2026-11-26).

### Cited Findings
| # | Route | Who is eligible | Cost | Automated | Still manual | Status |
|---|---|---|---|---|---|---|
| 1 | 번개장터 프로상점 상품 일괄등록 | Any member, non-business included [S] | No join/monthly fee [S]; sales fee 6/8/10% by category, clothing 10% [V] | Many listings from one upload (file format not found) | Join, photos, per-item data, shipping, chat | Official feature; format unverified |
| 2 | 번개장터 AI 상품 등록 (in app) | Members | None stated | Name/brand/description suggestions, price reference | Photos, review, submit, one item at a time (no batch found) | Official |
| 3 | 당근 여러 물건 글쓰기 (in app) | Verified users | None stated | Up to 30 photos split into one draft per item | Price, review, post | Official [F] |
| 4 | 후르츠 "타 플랫폼에서 상품 가져오기" | Account with identity verification and settlement account | None stated | Up to 500 on-sale items copied from another shop URL | Shipping/fee setting, fix categories, keep stock in sync | Official on 후르츠 side; **once per account**; source-platform risk |
| 5 | 후르츠 PC 상품 업로드 | Registered business only | None stated | Nothing beyond a web form (no bulk mentioned) | Every field | Official [F] |
| 6 | 중고나라 인증셀러 / 일괄 등록 | — | — | — | — | **Ends 2026-12-31** [F] |
| 7 | 중고나라 app/web registration | Members | None stated | AI draft; may auto-appear on the 네이버 카페 [prior] | Per item | Official |
| 8 | 번개 Open API | Contracted partners | Not stated | Read catalog and order (no listing create) [prior] | — | Not a listing route |
| 9 | Korean multi-channel ERPs (사방넷, 플레이오토 etc.) | Businesses | Sabangnet single plan reported ₩150,000/month [S] | — | — | No integration with the four found |
| 10 | Third-party multi-post apps (Fast Seller, dowflow) | Anyone | Subscription | Posts or pre-fills using your login | Varies | **Not sanctioned** |
| 11 | Phone share sheet / shortcuts | Anyone | Free | At most photo handoff | Text, price, submit | **Needs real-device test** |

Sources for each row are in the sections below.

### Inferences
- The realistic sanctioned design for one seller: capture once, generate drafts, then (a) 번개: 일괄등록 file if joining 프로상점 is acceptable, otherwise the in-app flow; (b) 당근: 30-photo multi-item flow; (c) 후르츠: one-time import for the back catalogue, manual afterwards; (d) 중고나라: manual.
- The earlier report's "you post it yourself" recommendation still holds for day-to-day new items; batch routes mainly help on 번개 and for a first-time back catalogue.

### Gaps
- No route was found that lets software publish a new listing on 당근, 후르츠 or 중고나라 on a recurring basis with platform permission.

## KQ1 (top priority). 번개장터 프로상점 "상품 일괄등록": who may join, consequences, file format

### Takeaway
An individual without business registration can apparently join for free, is approved by default and can leave at any time; joining does not by itself make you a 통신판매업자, but it raises the fee on clothing from about 6% to 10% and places you in a service designed for professional sellers. **The bulk file's format, columns, photo method, category codes and row limit could not be found anywhere public.**

### Cited Findings

**Eligibility and approval**
- "번개장터에 가입한 회원이라면 사업자가 아니더라도 누구나 프로상점 서비스에 가입할 수 있습니다. 월 이용료는 무료이며, 별도의 가입 비용은 발생하지 않습니다." [S] [판매자센터](https://seller.bunjang.co.kr/proshop/intro), [고객센터 FAQ 530](https://help.bunjang.co.kr/faq/11/530) (which of the two pages carries the exact sentence is unverified)
- 프로상점 features listed: 상품 일괄 등록, 주문 관리, 상품 등록/조회/수정, 정산 내역, 세금계산서. [S] [고객센터 FAQ 539](https://help.bunjang.co.kr/faq/11/539), [판매자센터](https://seller.bunjang.co.kr/proshop/subscribe/main)
- 약관 제4조 ②: approved "특별한 사유가 없는 한"; ③: usable immediately once approval reaches the member. The stated ground for refusal is a reason that would also block 번개장터 sign-up. [V] [프로상점 약관, 시행 2024-08-01](https://terms.bunjang.co.kr/terms/proshop.html)
- 약관 제7조 ①: the service is provided to members who want to sell "업(業)으로 ... 영위하거나 전문적으로 하려는". ②: 통신판매업자·사업자 etc. **must** join. [V] [프로상점 약관](https://terms.bunjang.co.kr/terms/proshop.html); same in [서비스 이용약관 제19조, 시행 2026-12-20](https://terms.bunjang.co.kr/terms/service.html) [V]

**통신판매업자 status and refunds**
- 제2조 5: "통신판매업자인 회원" is defined as those **among** 프로상점 members who do 통신판매 as a business under 전자상거래법. So the terms treat it as a subset, not every 프로상점 member. [V] [프로상점 약관](https://terms.bunjang.co.kr/terms/proshop.html)
- 제10조 (applies to 통신판매업자인 회원): comply with 전자상거래법·소득세법·부가가치세법; submit 상호, 사업자등록번호, 통신판매업신고번호 (may be shown to buyers); buyers may withdraw within 7 days of receipt (3 months / 30 days if goods differ from the contract); seller must cooperate with returns and give back settled money. [V] [프로상점 약관](https://terms.bunjang.co.kr/terms/proshop.html)
- 제11조: business registration details are asked for when a member wants a 세금계산서 for fees. [V] same
- Ordinary safe-payment trades: the seller "may accept or refuse" a return request before 구매확정 (이용약관 제15조 ②). [V] [서비스 이용약관](https://terms.bunjang.co.kr/terms/service.html)
- All members must already use 안전결제 (이용약관 제14조 ③), so the 프로상점 "안전결제 only" condition changes little. [V] same
- 통신판매업 신고 may be skipped if last year's 통신판매 transactions were under 50, or the seller is a 간이과세자. [S] [공정위 고시 제2022-4호](https://www.law.go.kr/%ED%96%89%EC%A0%95%EA%B7%9C%EC%B9%99/%ED%86%B5%EC%8B%A0%ED%8C%90%EB%A7%A4%EC%97%85%EC%8B%A0%EA%B3%A0%EB%A9%B4%EC%A0%9C%EA%B8%B0%EC%A4%80%EC%97%90%EB%8C%80%ED%95%9C%EA%B3%A0%EC%8B%9C) (the page confirmed title, number and 2022-04-05 effective date [F]; the criteria text did not load)

**Fees** (프로상점 운영정책, 시행 2025-09-17) [V] [proshop-policy](https://terms.bunjang.co.kr/terms/proshop-policy.html)
- 6%: 디지털, 가전제품, 차량/오토바이. 8%: 가방/지갑, 신발, 시계, 쥬얼리, 패션 액세서리, 스포츠/레저. 10%: 남성의류, 여성의류, 도서/티켓/문구, 그 외.
- 3.5% on separately paid 배송비; no separate general-shop 거래중개 fee on top; deliberately mis-setting categories can be sanctioned; fee follows the shop type at the time the buyer's payment request started.
- General shop fee was raised from 3.5% to 6% on 2025-09-17. [S][2nd] [소비자가 만드는 신문](https://consumernews.co.kr/news/articleView.html?idxno=738676)
- A search summary of the seller center still says "일괄 6%" with promotions up to 40% off; it conflicts with the dated policy table above and looks stale. [S] [판매자센터](https://seller.bunjang.co.kr/proshop/subscribe/main)

**Leaving**
- 약관 제5조: leave at any time; processed immediately; shop reverts to 일반상점 and 번개장터 use is not restricted; finish or cancel ongoing trades first; earlier rights and duties survive. [V] [프로상점 약관](https://terms.bunjang.co.kr/terms/proshop.html)
- Re-joining after leaving is possible. [S] [판매자센터](https://seller.bunjang.co.kr/proshop/intro)
- 운영정책 3 ②: if you had a general-shop restriction for restricted goods and escaped it by joining, the restriction can re-apply when you leave. [V] [proshop-policy](https://terms.bunjang.co.kr/terms/proshop-policy.html)

**Bulk upload itself**
- It is a 판매자센터 (web) feature. [S] [판매자센터](https://seller.bunjang.co.kr/proshop/subscribe/main)
- Neither the 프로상점 약관 nor the 프로상점 운영정책 mentions 일괄등록. [V] [약관](https://terms.bunjang.co.kr/terms/proshop.html), [정책](https://terms.bunjang.co.kr/terms/proshop-policy.html)
- Normal listings allow up to 12 photos (640×640 or larger) and up to 3 videos. [S] [FAQ 469](https://help.bunjang.co.kr/faq/42/469); 12-photo limit also on [번개장터 활용 백서](https://bgzt.co.kr/article/635) [F]. Whether the same applies to bulk rows is unknown.

**Tax context**
- Platforms report sellers' identity, sale count and amount to 국세청 quarterly, and 국세청 judges business income by continuity/repetition, with no published numeric threshold. [S][2nd] [이데일리/다음 2026-01-18](https://v.daum.net/v/20260118094245717). (Not specific to 프로상점.)

### Inferences
- Joining is low-friction and reversible, so joining once to look at the 일괄등록 screen is the fastest way to get the format. It is not free of side effects: sales paid while you are a 프로상점 are charged the category rate (clothing 10% vs about 6%), and you declare yourself a professional-style seller.
- Legal duties (청약철회, 사업자등록, tax) follow from what you actually do, not from the shop type. Selling your own used items occasionally is different from buying to resell. A 신고 exemption is not an exemption from being a business. This is not legal advice; ask 국세청/구청 if volume grows.
- For a clothing seller at ₩30,000 per item, the difference is about ₩1,200 per sale (₩3,000 vs ₩1,800).

### Gaps
- File type, template columns, how photos are attached (files, ZIP or URLs), category codes, rows per upload, listings per day, whether the bulk menu needs separate approval or business documents. Searches in Korean and English (official domains, blogs, YouTube, GitHub) returned nothing. I did not dig through the seller center's JavaScript for the login-only screen.
  - Test: log in at https://seller.bunjang.co.kr, after 프로상점 가입 find the 상품 일괄등록 menu, download the template, record columns/limits, upload 2 test items. Or ask 고객센터 for the template before joining.
- Whether buyers see a non-business 프로상점 labelled or treated as a business seller.
- Whether there is a minimum age or other condition in the join form.

## KQ2. 후르츠패밀리, 중고나라, 당근 seller programs and bulk routes

### Takeaway
후르츠 has one genuine bulk route (a one-time import of up to 500 items from another shop) plus a business-only PC upload; 중고나라 is shutting its certified-seller commerce on 2026-12-31; 당근 offers only its in-app multi-item AI writing for individuals.

### Cited Findings

**후르츠패밀리: shop import (new, terms effective 2026-09-09)**
- "내 샵 이전하기": choose 가져오기 after seller registration or from the banner on the upload screen, enter the existing shop URL, agree, set 배송비 and fee bearer; usually under 10 minutes. [F] [help](https://intercom.help/fruits-family-co/ko/articles/17028585)
- Limits: visible only with 본인 인증 and 정산 계좌; **once per account**; no ongoing sync; only on-sale items, newest first, **max 500**; the same shipping/fee settings apply to all. [F] same
- Terms: 후르츠 collects, converts and registers the public product information of the URL you give; excludes buyers, chats, reviews, sold/hidden items; does not circumvent a source platform's blocks and may stop; you must operate that shop (or be authorised), hold rights to photos/text, **and comply with that platform's terms**; imported items can go on sale without prior review; partial success uses up the one attempt. The terms name no list of supported source platforms. [F] [가져오기 이용약관](https://intercom.help/fruits-family-co/ko/articles/16780883)
- Counter-clause on the likely source: 번개 이용약관 제35조 ⑨ says the company does not permit collecting, copying or storing posts "회사 또는 회원에게 귀속되는" with "자동화된 도구(로봇, 스파이더, 스크립트, 스크래퍼, 크롤러 등) 내지 이에 준하는 일체의 방식". [V] [번개 이용약관](https://terms.bunjang.co.kr/terms/service.html)

**후르츠: other**
- No 입점 procedure needed; brands and professional sellers list the same way. [F] [입점](https://intercom.help/fruits-family-co/ko/articles/10575134)
- 사업자 정보 등록 (for repeated/continuous sellers: 개인사업자, 법인, 통신판매업자; attach 사업자등록증) unlocks **PC 상품 업로드**, 세금계산서, 정산내역. No bulk or Excel upload mentioned. After registering there are tax filing duties. [F] [사업자 안내](https://intercom.help/fruits-family-co/ko/articles/11536492)
- "내 상품 관리" bulk actions are status change, 상단업 (10/day), delete, fee/네고 options; not creation. [F] [help](https://intercom.help/fruits-family-co/ko/articles/10337495)
- No daily upload limit, but repeat/duplicate posts are banned. [F] [help](https://intercom.help/fruits-family-co/ko/articles/16862790). Since a 2026-09-08 update only **sold** items can be cloned. [F] [help](https://intercom.help/fruits-family-co/ko/articles/16862786)
- Fee (판매가+배송비) × 3.85%, seller or buyer pays. [F] [수수료 안내](https://intercom.help/fruits-family-co/ko/articles/3598730)

**중고나라**
- Commerce/인증셀러 is closing: new applications restricted since July 2026; new listings stop and existing ones are deleted from 12/21; open trades to be finished by 12/28; service ends **12/31** and the 인증셀러 terms are abolished. 셀러지원센터 membership and 네이버 카페 게시 이용권 remain. [F][2nd] [디지털데일리 2026-12-02](https://www.ddaily.co.kr/page/view/2026120214522531844)
- The 2025 launch of the 셀러지원센터 advertised "상품 일괄 등록". [F][2nd] [ZDNet Korea 2025-04-10](https://zdnet.co.kr/view/?no=20250410091140)
- 셀러회원 means 사업자 members, approved by the company; a paid 입점 (카페 게시 이용권) is required; automated access ("에이전트, 로봇, 스크립트...") is banned (제14조 ④); cancelling after 3 business days costs 30% of the ad fee plus used portion (제10조 ⑥). Terms dated 2024-05-13. [F] [셀러 약관](https://common.joongna.com/static/terms/Seller/TermsOfService/TermsOfService_v2.html)
- Help-center articles "상품 일괄등록 방법" and an Excel upload error article exist. [S] [help center](https://help.joonggonara.co.kr/hc/ko/articles/43228018435609) (403 on fetch)
- Individuals who keep selling many items in one category can be sanctioned as suspected businesses. [S] [help](https://help.joonggonara.co.kr/hc/ko/articles/45267233945113)
- The web site has 판매하기/등록 links to `/product/form?type=regist`, while its banner pushes the app. [F] [web.joongna.com/event/1400](https://web.joongna.com/event/1400). 나무위키 says registration became app-only in 2025 (conflict). [S][2nd] [나무위키](https://namu.wiki/w/%EC%A4%91%EA%B3%A0%EB%82%98%EB%9D%BC)
- Member terms 제31조: registering goods with a third-party external program is at the seller's sole risk ("...제3의 외부업체의 프로그램을 이용하여 물품을 등록하는 경우 ... 회사는 아무런 책임을 지지 아니하며..."). Items may be auto-exposed to the 네이버 카페 (제11–12조). [prior][V then] [이용약관](https://web.joongna.com/policy/terms) (today's fetch did not return the full text, so not re-checked)

**당근**
- 여러 물건 글쓰기: switch it on, upload up to 30 photos, AI splits them into per-item posts; you edit and enter the price. [F] [당근 보도자료](https://about.daangn.com/company/pr/archive/%EB%8B%B9%EA%B7%BC-ai-%EA%B8%B0%EB%B0%98-%EC%97%AC%EB%9F%AC-%EB%AC%BC%EA%B1%B4-%EA%B8%80%EC%93%B0%EA%B8%B0-%EA%B8%B0%EB%8A%A5-%EC%B6%9C%EC%8B%9C/)
- 비즈프로필 product selling needs 사업자등록증 and is open to limited categories (reported as food); no bulk upload or API found. [S][2nd] [당근비즈니스 신청 페이지](https://business.daangn.com/store-request-landing) (page text did not load), [blog](https://geowise.co.kr/guide/daangn-bizprofile)
- Since 2026-07-21, selling used goods requires phone identity verification. [S] [당근 고객센터](https://daangn.com/wv/faqs?from_tag=true&q=%EC%9A%B4%EC%98%81%EC%A0%95%EC%B1%85)

**번개장터, other official near-zero-manual services**
- AI 상품 등록 (in app): analyzes photos, identifies brand/product line, helps with description and price. [prior] [디지털데일리 2026-05-29](https://www.ddaily.co.kr/page/view/2026052901002168299); "AI 제안" for name and description on [번개장터 활용 백서](https://bgzt.co.kr/article/635) [F]. No multi-item batch version found.
- 위탁 (consignment, "판매맡기기") stopped accepting new requests on 2026-11-26 and its policy was abolished on 2026-12-20. [V] [매입/위탁 운영정책 부칙](https://terms.bunjang.co.kr/terms/proxy_policy.html)
- 이용약관 still lists 매입서비스 (company buys your item, 제26조) and 전문매입업자 연결 (quotes from buy-in dealers, 제27조). These sell to a buyer; they do not create your listing. [V] [이용약관](https://terms.bunjang.co.kr/terms/service.html)

### Inferences
- 후르츠 import is the closest thing to "cross-posting for free": list on the source shop first, then import once. It is a back-catalogue tool, not a daily pipeline, and buys nothing for future items. Stock must be removed by hand on each side after a sale.
- The import is sanctioned by 후르츠, **not** by the source platform. If the source is 번개장터, 제35조 ⑨ appears to cover this kind of automated copying, and 후르츠's terms put compliance on you. Treat the 번개-side risk as real but unmeasured; asking 번개장터 first is the clean option.
- 중고나라 bulk upload should be treated as gone.

### Gaps
- Which source platforms the 후르츠 import actually accepts (check the in-app screen; do not submit unless you want to spend the one attempt), and whether it works with a 당근 profile.
- Whether 후르츠 PC upload has a multi-file option.
- Whether any bulk upload survives for 중고나라 카페 이용권 holders after 12/31.
- Current 번개 매입 eligible categories after the old policy's repeal (formerly digital goods).
- Official 당근 text on individuals using 비즈프로필 for used goods.

## KQ3. Korean multi-channel listing solutions with official integration

### Takeaway
No official integration between a Korean multi-channel listing solution and 번개장터, 중고나라, 후르츠패밀리 (or 당근) was found. The multi-posting tools that do exist are unofficial and use your own login.

### Cited Findings
- 플레이오토's affiliate-mall page names none of the four (it is a highlights page, not the full list). [F] [plto.com](https://www.plto.com/affiliate/ShopLink/)
- 사방넷 advertises 650–700 malls; its list page is script-rendered; a search summary of the first 100 rows named no secondhand marketplace. [S] [support-malls](https://www.sabangnet.co.kr/service-intro/support-malls)
- 사방넷 base single plan reported at ₩150,000/month. [S][2nd] [샵링커 blog](https://blog2.shoplinker.co.kr/post-1783311810)
- **Fast Seller** (developer TOGG): posts to 번장, 후르츠패밀리 and 콜렉티브 at once, AI drafts, sold-status sync; you log in to each account inside the app; free tier, ₩30,000/month for 100 uploads, ₩59,000 for 300; no claim of partnership. [F] [App Store](https://apps.apple.com/us/app/fast-seller/id6772741681)
- dowflow (Chrome extension) fills 번개/중고나라/후르츠 web forms; TeddyRelist, a similar tool, has shut down. [prior] [dowflow](https://chromewebstore.google.com/detail/dowflow-%EB%B9%88%ED%8B%B0%EC%A7%80-%EC%9D%98%EB%A5%98-%ED%95%9C-%EB%B2%88%EC%97%90-%EC%98%AC%EB%A6%AC%EA%B8%B0/hdpbfjdhhifgjmibhdeackbkmekonfdf)
- 번개 운영정책 prohibits giving a third party access to your account. [prior] [운영정책](https://terms.bunjang.co.kr/terms/service-policy.html)

### Inferences
- An app where you log in to 번개장터 inside it is not a sanctioned route: the platform has not approved it, and it is exposed to the access-method, automated-tool and account-access clauses. The existence of a paid app in the App Store is not evidence of platform permission.
- ERP solutions are built for open markets and business sellers; they would not fit personal volume even if an integration existed.

### Gaps
- Full vendor mall lists for 샵링커, 셀릭, 셀러툴, 샵플링 were not read. Absence here is "not found", not proof.

## KQ4. Partnership doors (partner API, developer programs)

### Takeaway
The only documented door is 번개장터's contract-based partner API, which is buy-side (reselling 번개 inventory abroad) and cannot create listings. No developer program open to individuals was found on any of the four.

### Cited Findings
- Partner inquiry form ("파트너십 문의하기") for API partners who sell 번개 products worldwide; asks for company and website details; links to api.bgzt.guide. [F] [sell-global.bunjang.co.kr](https://sell-global.bunjang.co.kr/)
- API needs a signed contract and partner account; token contact partner_global@bunjang.co.kr; no product create/update endpoint. [prior] [overview](https://api.bgzt.guide/doc-658619.md), [index](https://api.bgzt.guide/llms.txt)
- 번개 ad partnerships are a separate page (ads only). [S] [ads-partner](https://ads-partner.bunjang.co.kr/)
- 당근's only machine interface found is an ads MCP (read/analysis of ad data). [prior] [중앙이코노미뉴스](https://www.joongangenews.com/news/articleView.html?idxno=548412)

### Inferences
- A personal tool is unlikely to get API access. A short 고객센터 question is more useful: (1) is the 일괄등록 template available to a non-business 프로상점, (2) may I generate that file with my own program, (3) may I import my shop into another service.

### Gaps
- No partner or developer contact specifically for 당근, 후르츠 or 중고나라 listing integration was found.

## KQ5. Mobile handoff: share sheet, deep links, iOS Shortcuts

### Takeaway
No source shows that any of the four apps accepts shared photos or text into its listing write screen, and none documents a write-screen deep link. Everything here is "needs a real-device test".

### Cited Findings
- Android: an app appears in the share sheet only if it declares `ACTION_SEND` / `ACTION_SEND_MULTIPLE` intent filters for the MIME type, and the receiving app decides what to do with it. [F] [Android Developers](https://developer.android.com/training/sharing/receive)
- iOS: a shortcut with "Show in Share Sheet" can be run from another app's share button and receives the content as input. [F] [Apple](https://support.apple.com/guide/shortcuts/apd163eb9f95/ios). Images are a supported input type; share-sheet shortcuts have limited memory. [S] [Apple input types](https://support.apple.com/guide/shortcuts/apd7644168e1/ios)
- 번개장터 universal-link file (m.bunjang.co.kr) claims only the path `/`; its Android asset-links file delegates all URLs to `kr.co.quicket`. [V] [AASA](https://m.bunjang.co.kr/.well-known/apple-app-site-association), [assetlinks](https://m.bunjang.co.kr/.well-known/assetlinks.json)
- A `bunjang://` scheme exists (the terms pages link `bunjang://close`); no write-screen URL is documented. [V] [terms](https://terms.bunjang.co.kr/terms/service.html)
- 중고나라 iOS universal links include `/product/*` (excluding `/product/list`), which pattern covers the web sell URL `/product/form`. [V] [AASA](https://web.joongna.com/.well-known/apple-app-site-association). Android asset-links file delegates to `com.elz.secondhandstore`. [V] [assetlinks](https://web.joongna.com/.well-known/assetlinks.json)
- 후르츠: both app-link files returned 403. 당근: not requested.

### Inferences
- Opening `https://web.joongna.com/product/form?type=regist` on an iPhone with the app may open the app; whether it lands on the write screen is untested.
- A Shortcut can plausibly do the "preparation" half: receive photos and text, save images to an album, copy the description, open the target app. It cannot press buttons inside another app. (The specific actions "Save to Photo Album", "Copy to Clipboard", "Open App" were not source-checked here; confirm in the Shortcuts app.)

### Gaps
Real-device tests (stop before the final 등록 button so nothing is published):
1. **Android share, photos:** in Gallery select 3 photos → 공유. Are 당근 / 번개장터 / 후루츠 / 중고나라 listed? Tap each: does it open 글쓰기 (not chat or image search), with photos attached and in order? Repeat with 1 and with 12 photos.
2. **Android share, text:** in a notes app share a title + description. Which apps appear, and which field receives the text?
3. **iOS share:** in Photos select 3 photos → 공유 → app row → 더 보기. Same checks.
4. **iOS link:** Shortcuts → "URL 열기" with `https://web.joongna.com/product/form?type=regist`. App or Safari? Write screen or home?
5. **App shortcuts:** long-press each app icon; is there a 판매하기/글쓰기 quick action?
6. **iOS app actions:** Shortcuts → add action → 앱 tab; do any of the four expose actions?
