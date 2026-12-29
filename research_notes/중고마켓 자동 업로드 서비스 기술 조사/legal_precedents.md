# Legal/regulatory risk and business precedents: auto-listing to Korean secondhand marketplaces (as of 2026-12-29)

Source-strength tags: **[fetched]** = page opened and read through a summarizing fetch tool; **[search]** = only a search-engine summary of the page was seen, so verify before quoting. Nothing here is legal advice.

## A1. 정보통신망법, criminal and civil automation law, platform terms (does it apply when the user's own account is used?)

### Takeaway
Using the user's own account does not by itself make access lawful: Korea's Supreme Court measures access authority by what the service provider granted, and a third party given an ID/password generally has none unless it is effectively the user's own act or the provider consents or would presumably consent. 당근 treats unapproved macro posting as abuse, and no Korean marketplace permission for third-party auto-posting was found.

### Cited Findings
Credential delegation (most on-point rule)
- 대법원 2005. 11. 25. 선고 2005도870: even where a user shares ID/password and permits a third party to use the system, "원칙적으로 그 제3자에게는 정당한 접근권한이 없다". Exceptions: (1) the third party is merely the user's messenger or performs the user's factual acts ("이용자의 사자(使者) 내지 사실행위를 대행하는 자에 불과"), for the user's benefit and per the user's intent, so it is socially the user's own use; (2) the provider gave the user power to let third parties use it; (3) the provider was told and would presumably have consented. The provider, not the user, sets the scope of authority. — [nepla case page](https://www.nepla.ai/case/%EB%8C%80%EB%B2%95%EC%9B%90/2005%EB%8F%84870) [fetched]

야놀자 v. 여기어때
- 대법원 2022. 5. 12. 선고 2021도1533 affirmed acquittal on all three charges (network intrusion, database-producer rights, computer-obstruction of business). Access authority is judged by what the provider granted, based on objective circumstances including protective measures and terms of service. No intrusion because the API was discoverable with ordinary tools, had no blocking measure, and the terms were unlikely to bind non-members and did not restrict access itself. — [Shin & Kim newsletter](https://www.shinkim.com/kor/media/newsletter/1843) [fetched]
- Same ruling: computer-obstruction of business requires that an obstruction of information processing actually occurred; it was not proven. Database-right infringement requires a substantial part (quantity and quality); repeated small extractions count only if the result equals substantial copying. — [Shin & Kim](https://www.shinkim.com/kor/media/newsletter/1843) [fetched]
- The criminal first instance convicted; the appeal court acquitted; the Supreme Court affirmed. In the parallel civil case (서울중앙지법 2021. 8. 19. 2018가합508729) the court found unfair-competition tort liability (then 부정경쟁방지법 2(1)(카), now (파)) and partly granted damages. — [Shin & Kim](https://www.shinkim.com/kor/media/newsletter/1843) [fetched]
- The civil appeal (서울고법 2021나2034740) is reported as final, with liability for unfair competition. — [Law Times commentary and related results](https://www.lawtimes.co.kr/news/articleView.html?idxno=182087) [search]

Macro / automation criminal law
- 대법원 2019. 12. 12. 선고 2017도16520: developers of an auto-comment/auto-message macro were acquitted of distributing a "malicious program". The program worked through the same routes and methods as an ordinary user and no server failure was shown. The case did not decide computer-obstruction-of-business liability for macro use. — [법률신문](https://www.lawtimes.co.kr/news/157994) [fetched via redirect]
- Lower courts have convicted organized, repetitive macro manipulation of portal comment rankings as computer-obstruction of business (서울중앙지법 2018고합823); outcomes in Kakao T driver-app macro cases diverged. — [albup case page](https://albup.co.kr/page/judgement_detail.php?com_idx=18924), [리걸타임즈](https://www.legaltimes.co.kr/news/articleView.html?idxno=50251) [search]
- Intrusion under 정보통신망법 48(1) carries up to 5 years' imprisonment or KRW 50M fine (Art. 71), attempts included. — [법령 text on Wikisource](https://ko.wikisource.org/wiki/%EC%A0%95%ED%86%B5%EB%A7%9D%EB%B2%95) [search; confirm on law.go.kr]

Civil: database and data-misuse claims
- A firm that crawled Naver Pay Real Estate listings (다윈중개) was ordered to pay KRW 80M for database-producer-right infringement; the unfair-competition claim was reportedly not accepted. — [리걸타임즈](https://www.legaltimes.co.kr/news/articleView.html?idxno=94027) [search; article page did not load]
- 부정경쟁방지법 has a data-misuse provision (카목) covering acquisition of data without access authority or by improper means, separate from the general "성과 도용" clause (파목). — [nepla wiki](https://www.nepla.ai/wiki/%EC%A7%80%EC%8B%9D%EC%9E%AC%EC%82%B0/%EB%B6%80%EC%A0%95%EA%B2%BD%EC%9F%81/%EB%8D%B0%EC%9D%B4%ED%84%B0-%EB%B6%80%EC%A0%95%EC%82%AC%EC%9A%A9-rv5n72p1g8zm) [search]

Korean marketplace terms
- 당근 help center: posting posts or comments by automated means such as macros without prior permission is classed as abuse (부정 이용), as is selling, promoting or distributing such programs; content can be hidden and service use restricted. — [당근 고객센터](https://www.daangn.com/wv/faqs?_fp=037e75f5365da1b1021b4d1a1588a72e&q=%EC%8B%A0%EA%B3%A0%2F%EC%B0%A8%EB%8B%A8) [search; direct fetch returned HTTP 403 and was not retried]
- 번개장터 announced (2025-08-18, effective 2025-09-17) a terms amendment banning collection, copying, storage or distribution of service data by robots, spiders, scripts, scrapers, crawlers or similar, including for AI training. — [번개장터 notice](https://help.bunjang.co.kr/notice/1001) [search; page body did not render on fetch]
- 후루츠패밀리 terms (page dated 2025-01-13): Art. 26(1) bans interfering with the service or using the app "in a way other than the company's instructions", and mass/repetitive account activity; sanctions include warning, suspension, expulsion (Art. 8). No explicit macro-posting or account-sharing clause was found. — [후루츠패밀리 이용약관](https://intercom.help/fruits-family-co/ko/articles/3683933-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80) [fetched]

### Inferences
- Crawling, database-right and 부정경쟁 data claims mostly concern taking a platform's or others' data. Uploading a user's own listing is exposed far less to them. A "market price suggestion" feature built on scraped listings would bring them back in.
- For 정보통신망법 48 with the user's own account, risk depends on architecture. Lowest to highest (my ranking, not a court's): (1) generate text/photos and the user pastes or shares them into the official app; (2) a tool on the user's device fills the form and the user reviews and presses submit (closest to the "messenger/factual act" exception in 2005도870); (3) a tool on the user's device posts autonomously; (4) a company server logs in with stored credentials or session cookies and posts (weakest fit with the exception).
- Unlike the non-member scraper in 2021도1533, end users are members bound by terms. An express macro ban (당근) makes the "provider would presumably consent" exception hard to argue.
- Low-volume, user-initiated posting that causes no system disruption is unlikely to meet the actual-obstruction element of 업무방해. The realistic first consequence is account sanctions on the user, plus civil or contract action against the operator.

### Gaps
- No Korean ruling on an agent or app posting listings with the user's own account and session was found.
- The full text of 당근 and 번개장터 terms on automation, third-party apps and account delegation could not be read.
- No 2025–2026 Korean ruling on AI agents was found.

## A2. 개인정보보호법 (credentials, session cookies, photos with personal data)

### Takeaway
A service holding user credentials, cookies or photos is a personal-data processor in a much stricter 2026 environment: higher maximum fines since 2026-09-11, and a new 2026-08-20 rule restricting agents that scrape with automated tools under the data-transfer right.

### Cited Findings
- Amendments effective 2026-09-11 raised the administrative fine cap from 3% to 10% of total revenue for repeated or serious violations (for example leaks affecting 10M+ people or repeat violations within 3 years); 10% is a ceiling, not the default. Leak-possibility notification duties were also added. — [디지털데일리 2026-09-10](https://www.ddaily.co.kr/page/view/2026091014535302913), [서울신문 2026-09-10](https://m.seoul.co.kr/news/society/2026/09/10/20260910500300) [search]
- Enforcement Decree Art. 42-6 (effective 2026-08-20 for public-system operators and designated health, telecom and energy holders; 2027-02-20 for general private companies meeting the size test): an agent making a data-transfer request with automated tools such as scraping must use a method agreed in advance with the holder, and must pass the data to the data subject without storing it. The size test is average revenue over KRW 180B plus sensitive/unique-ID data of 50,000+ people or personal data of 1M+ people. — [datalaw.kr](https://datalaw.kr/posts/mydata-transfer-right-who-and-when/) [fetched]
- The rule drew objections from the financial sector; PIPC said existing methods may continue while a prior-agreement application is pending, with a phased move to APIs. — [서울신문 2026-08-11](https://m.seoul.co.kr/news/economy/2026/08/11/20260811500291) [search]
- PIPC issued generative-AI personal-data processing guidance (covering API-based LLM use) and revised privacy-policy drafting guidance for generative AI in 2026. — [newsis 2026-04-24](https://mobile.newsis.com/view/NISX20260424_0003604909), [정책브리핑](https://www.korea.kr/news/policyNewsView.do?newsId=148947194) [search]

### Inferences
- The scraping rule governs reading personal data out under the transfer right, not posting listings. It still shows the regulator's direction: agents using automated tools need the holder's prior agreement. A feature that imports a user's past listings or sales history from a platform could fall in its scope if the platform meets the size test.
- Not storing passwords or session cookies on a server (keep them on the user's device) reduces breach exposure and also fits the 2005도870 analysis better.
- Photos can contain faces, addresses, shipping labels, serial numbers or license plates. Sending them to a foreign LLM API likely raises 처리위탁 / 국외이전 disclosure duties (개인정보보호법 26, 28-8). On-device masking and minimization would help. This statutory mapping is my inference and was not verified against a source.

### Gaps
- No PIPC decision or guidance specifically on storing third-party marketplace credentials or cookies was found.
- Current 안전성 확보조치 기준 requirements for encrypting stored third-party credentials were not checked.
- Whether 당근 or 번개장터 meet the Art. 42-2 size test was not verified.

## A3. 전자상거래법, 통신판매업, tax, AI기본법, liability for AI-written descriptions

### Takeaway
Frequent sellers can become 사업자 (mail-order report and tax duties). A service that generates listing text with AI is likely to carry AI Basic Act transparency duties, whose fine grace period nominally ends 2027-01-22. Misdescription liability stays with the seller.

### Cited Findings
Seller status and tax
- 통신판매업 report is not required for 간이과세자 or for sellers with fewer than 50 mail-order transactions in the previous year (공정위 고시). — [thecheck](https://thecheck.co.kr/mail-order-business-report-exemption/), [watax](https://www.watax.kr/37b6b0d2-2682-81c9-b8a0-e137fe279e46) [search; 고시 text not checked]
- A 2026 amendment to the 전자상거래법 Enforcement Decree cut the individual-seller data that C2C intermediaries must verify from five items (name, birth date, address, phone, email) to phone and email (cabinet approval reported 2026-07-14). — [Daum 2026-07-14](https://v.daum.net/v/20260714132950295) [search]
- The National Tax Service first sent 종합소득세 notices based on secondhand-platform data in May 2024 (525 high-volume sellers) and sent notices again in 2025. — [조세일보](https://m.joseilbo.com/news/view.htm?newsid=523691), [한국세정신문](https://www.taxtimes.co.kr/news/article.html?no=269878) [search]
- Taxability turns on 사업성 (continuous, repeated, profit-seeking) with no fixed threshold; the widely cited "50 transactions / KRW 48M" is not an official NTS tax standard. — [일간NTN](https://www.intn.co.kr/news/articleView.html?idxno=2035734), [헤럴드경제](https://mbiz.heraldcorp.com/article/3396568) [search]

AI Basic Act (AI기본법)
- In force 2026-01-22. The generative-AI labeling duty falls on AI business operators (providers of AI products/services), not on general users who post outputs. Externally distributed outputs must let users know AI made them; deepfake-like content needs clear marking. Fines go up to KRW 30M. The government set a grace period of at least one year (through 2027-01-22), with exceptions for serious harm; extension was under review in December 2026. — [kaiec 2026-12-05](https://kaiec.kr/news/2026-12-05-ai-basic-act-labeling-grace-period/) [fetched; secondary source]

Liability for wrong descriptions
- Negligent misstatement of condition is mainly civil liability (하자담보 or tort); fraud requires intent to deceive, judged from price, sourcing, condition and seller expertise. — [supple.kr](https://supple.kr/news/cmtb7irzt006fmf0m3jhwmh5d), [네이트뉴스 2026-08-27](https://m.news.nate.com/view/20260827n26657) [search]
- A seller who did not know an item was counterfeit can still face warranty liability (rescission, refund, damages) if the deal assumed it was genuine. — [supple.kr](https://supple.kr/news/cmtb7irzt006fmf0m3jhwmh5d) [search]

### Inferences
- An app that turns photos into listing text for consumers is probably an AI "이용사업자" offering a generative-AI service, so it should give advance notice that AI is used and mark or disclose AI-written output. Confirm against the statute and MSIT transparency guideline.
- A hallucinated brand, model, spec, defect status or authenticity claim lands first on the user as seller. The product should force review and confirmation, avoid asserting authenticity or "no defects" from photos, and disclaim in terms. A consumer-facing operator may not be able to disclaim its own negligence entirely.
- A high-volume bulk-upload feature pushes users toward 사업자 status (report, tax, consumer-protection duties) and toward each platform's professional-seller rules.

### Gaps
- No authority on AI-generated listing descriptions specifically.
- No official 2026 NTS announcement on secondhand-platform taxation was found.
- MSIT/law.go.kr primary texts of the AI Act and decree, and any final decision on extending the grace period, were not checked.

## A4. App store rules

### Takeaway
Google Play bars AccessibilityService use where the app autonomously plans and executes actions (static rule-based automation is allowed with disclosure and consent). Apple requires that an app using a third-party service be specifically permitted under that service's terms.

### Cited Findings
- Google Play: use of the Accessibility API that lets an app "autonomously initiate, plan, and execute actions or decisions" is strictly prohibited. "Deterministic, rule-based automation, where behavior follows a static, human-defined script" is not prohibited. Automation tools and assistants do not qualify as accessibility tools; non-accessibility apps need a separate prominent in-app disclosure and affirmative consent, and a console declaration; violations can mean suspension or account termination. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/10964491?hl=en) [fetched]
- Developer forum threads show it is unsettled whether a user-requested, user-approved AI-planned task counts as "autonomous"; no Google answer was found. — [Play community thread](https://support.google.com/googleplay/android-developer/thread/476056638/accessibilityservice-in-a-user-requested-ai-assistant-does-the-autonomy-rule-apply) [search]
- Apple 5.2.2: if an app uses or accesses a third-party service, "ensure that you are specifically permitted to do so under the service's terms of use. Authorization must be provided upon request." — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) [fetched]
- Apple 5.1.1(v): an app "may not store credentials or tokens to social networks off of the device". 5.1.2(i): disclose sharing of personal data with third parties, including third-party AI, and get explicit permission first. — [Apple](https://developer.apple.com/app-store/review/guidelines/) [fetched]

### Inferences
- An Android agent that reads screens and decides what to tap to post in 당근/번개장터 is very likely disallowed on Play. A fixed script with user consent is arguably allowed by Google but would still breach platform terms.
- On iOS, 5.2.2 means automated posting into another marketplace app or site without that marketplace's permission risks rejection or removal. Share-sheet or clipboard helpers that do not access the platform avoid this.

### Gaps
- Whether Apple treats 당근-type apps as "social networks" under 5.1.1(v) is unclear.
- A reported Play effective date of 2026-01-28 for the autonomy rule comes from third parties and was not confirmed.

## B1. Precedents: cross-listing services abroad

### Takeaway
Cross-listing is an established low-priced subscription SaaS category that uses official APIs where they exist (notably eBay, and reportedly Etsy) and the seller's own browser or phone session elsewhere. No lawsuit or cease-and-desist against a cross-lister was found, but Vinted's reported late-2026 ban shows the session-based route can be cut off.

### Cited Findings
Pricing (late 2026, review blogs, figures vary)
- Vendoo about $14.99 / $29.99 / $59.99 per month; Nifty crosslisting $39.99 (1,500 active items) and $59.99, cloud-based delisting/sharing; Crosslist about $29.99–$44.99 with roughly 11–12 marketplaces; List Perfectly from about $29, auto-delist only around $99. — [glammlist](https://glammlist.com/guides/best-crosslisting-apps/), [resylr](https://www.resylr.com/blog/crosslisting-app-pricing-comparison/), [voolist](https://www.voolist.com/blog/vendoo-vs-nifty) [search]

Connection method
- eBay and Etsy are described as connecting through official APIs; Poshmark, Depop, Vinted, Facebook Marketplace and others are filled through the user's own sign-in via browser extension or phone. Sources disagree on Etsy (one says extension). — [flipsail](https://www.flipsail.io/blog/best-cross-listing-tools-2026), [ecomli](https://ecomli.com/blog/best-cross-listing-software), [Secnd](https://trysecnd.com/cross-listing-app) [search]

Marketplace stances
- eBay: user agreement posted 2026-01-20, effective 2026-02-20, bans robots, scrapers and other automated means, naming buy-for-me agents, LLM-driven bots and order flows without human review, unless eBay gives prior express permission. Vendor blogs read listing tools as unaffected; the wording is broad. — [ppc.land](https://ppc.land/ebay-bans-the-robot-shopper-unless-ebay-sends-the-invitation/), [Value Added Resource](https://www.valueaddedresource.net/ebay-bans-ai-agents-updates-arbitration-user-agreement-feb-2026/) [search]
- Poshmark: community guidelines bar unauthorized programs or automation; enforcement reportedly lighter than the wording (temporary "share jail"). — [flipsail](https://www.flipsail.io/blog/poshmark-bot-guide-2026) [search]. Its May 2025 excessive-listing-removal penalty was retired effective 2026-07-23. — [ResaleOS audit](https://www.resaleos.co/blog/is-crosslisting-against-the-rules-marketplace-policy-audit) [fetched; vendor, paraphrase]
- Mercari: no verified ban on multichannel listing; the seller bears oversell risk; same-site duplicates are removed. — [ResaleOS](https://www.resaleos.co/blog/is-crosslisting-against-the-rules-marketplace-policy-audit) [fetched; vendor]
- Depop: cross-listing through third-party platforms is reported as expressly permitted under its rules, even as new US terms (effective 2027-01-01) ban AI shopping agents. — [Value Added Resource 2026-11-18](https://www.valueaddedresource.net/depop-us-terms-january-2027/) [fetched]
- Vinted: per cross-list vendor Crosslist, terms effective 2026-10-08 bar unauthorized third-party apps and bots including cross-listing apps; it stopped onboarding new Vinted users and reports some 24-hour suspensions. — [Crosslist blog](https://crosslist.com/blog/vinted-cross-listing) [search]. Competitor List Perfectly says it still supports Vinted. — [List Perfectly](https://listperfectly.com/selling/list-perfectly-vinted-integration-compliant-crosslisting/) [search]. No official Vinted text confirming this was read.
- Facebook Marketplace: no verified cross-listing-specific ban; automating Marketplace actions may not be permitted under Meta terms, and posting-rule enforcement tightened in May 2026 per a vendor. — [ResaleOS](https://www.resaleos.co/blog/is-crosslisting-against-the-rules-marketplace-policy-audit) [fetched; vendor]

### Inferences
- The recurring paid value is not only posting: it is inventory sync and auto-delisting after a sale (gated to higher tiers), which prevents overselling. A Korean product posting to several platforms would need this from day one.
- Korean marketplaces appear to offer no public consumer listing API (none was found), so a Korean cross-lister would sit on the riskier session-based side of this split, against an express ban at 당근.
- Same-platform duplicate or repeated relisting rules apply separately from cross-platform rules.

### Gaps
- No lawsuits, C&Ds, funding, acquisition or shutdown news for Vendoo, List Perfectly, Crosslist, Nifty, Flyp or PrimeLister was found (limited searching; not proof of absence).
- Official policy texts of Poshmark, Mercari, Vinted, Etsy and Facebook were not read directly; Etsy's stance on cross-listers and PrimeLister specifics were not researched.

## B2. 2025–2026 disputes over AI agents acting on marketplaces

### Takeaway
A US appeals court held that the user, not the agent developer, "accesses" the site when the agent runs on the user's device, but left contract and tort claims open. Platforms are responding with terms and technical blocks (Amazon, eBay, Depop).

### Cited Findings
- Amazon v. Perplexity: district court granted a preliminary injunction on 2026-03-09; the Ninth Circuit vacated it on 2026-08-04, holding Amazon unlikely to prove "access" under CFAA/CDAFA because the Comet assistant is a tool on the user's machine and Perplexity's servers do not talk to Amazon's. It did not decide terms-of-service, contract or tort theories, and agents with more autonomy or direct server communication may still be liable. It distinguished Facebook v. Power Ventures, where the defendant's own systems sent messages to Facebook. — [Cooley 2026-08-06](https://www.cooley.com/news/insight/2026/2026-08-06-ninth-circuit-rules-on-ai-agent-access-to-third-party-websites-under-cfaa) [fetched]
- Rehearing en banc was denied 2026-09-10 (mandate 09-18); the case continues in district court with a motion to dismiss. — [Courthouse News](https://www.courthousenews.com/no-9th-circuit-rehearing-in-amazon-perplexity-case/amazon-perplexity-no-rehearing/), [agentready](https://www.agentready.market/research/ninth-circuit-denies-amazon-en-banc-ai-shopping-agents) [search]
- Amazon blocked Meta's Muse agent from 2026-09-20, saying it did not identify itself, was deployed without notice and could reach account pages. Amazon's Conditions of Use (updated 2026-08-14) require agents to identify as "Agent/[name]" in the user agent, not imitate human speed or patterns, answer honestly whether they are a computer, and stop on request. Meta says Muse cannot see passwords or payment methods. — [mixed-news](https://mixed-news.com/en/amazon-blocks-meta-muse-agent-shopping-conditions-of-use/) [fetched]
- eBay began blocking some third-party agents including Muse (reported 2026-11-13); eBay calls its approach selective rather than a total ban and says it is talking with potential partners. — [The Paypers](https://thepaypers.com/payments/news/ebay-restricts-third-party-ai-agents-including-metas-muse) [fetched]
- Depop's new US terms (effective 2027-01-01) ban robots, buy-for-me agents, LLM-driven bots and order flows without human review without prior express permission; rest-of-world terms do not add this. — [Value Added Resource](https://www.valueaddedresource.net/depop-us-terms-january-2027/) [fetched]
- A German consumer group issued a legal warning to Meta over Muse terms (data protection). — [TNW](https://thenextweb.com/news/meta-muse-terms-germany-consumer-group-legal-warning) [search]
- Korea: 당근 launched an ad-account MCP (September 2026) for ChatGPT/Claude and an ads Open API beta (October 2026). Both are advertiser tools, not secondhand listing access; no AI-agent policy was described. — [한국경제 2026-11-09](https://www.hankyung.com/article/202611093475i) [fetched]

### Inferences
- The Perplexity holding does not carry over to Korea automatically: 2005도870 asks what the provider authorized, and only excepts a third party that is effectively the user's own hand.
- The common direction is "agents only with permission or partnership, identified, with a human confirming". Designing for disclosure, human confirmation and stop-on-request, and seeking platform partnership, is the defensible path.
- 당근's opening of ad APIs/MCP suggests partnership-gated access is possible in principle, but nothing indicates it will extend to C2C listing.

### Gaps
- No report that either the Amazon or eBay block on Muse had been lifted.
- No AI-agent-specific clause or block announcement by 당근, 번개장터 or 후루츠패밀리 was found. Nothing on a "피클" agent dispute was searched (outside this scope).

## C. Korean competitive landscape

### Takeaway
"We sell it for you" in Korea is mainly asset-heavy, fashion-centered consignment or buy-back (차란, 무신사 유즈드, 번개장터), with platforms adding their own AI listing tools. No legitimate consumer service that cross-lists to 당근/번개장터/후루츠 was found, only gray-market macro programs.

### Cited Findings
Consignment / pickup-and-sell
- 차란 (마인이스) handles pickup, cleaning, photos, listing and shipping. Series A KRW 10B (April 2024). — [ZDNet Korea 2024-04-24](https://zdnet.co.kr/view/?no=20240424082355) [search]. Series B KRW 16.8B (September 2025), cumulative KRW 32.2B, over 1M sign-ups. — [ZDNet Korea 2025-09-17](https://zdnet.co.kr/view/?no=20250917224722) [search]
- 리클 (used-clothing pickup/resale) entered simplified court rehabilitation on 2025-12-09 and went to M&A. — [SmartToday](https://www.smarttoday.co.kr/ko-kr/articles/110077) [search]. A company database lists it as acquired in September 2026. — [THE VC](https://thevc.kr/recl) [search; acquirer and price unconfirmed]
- 무신사 유즈드 (inspection, cleaning, photography, listing, shipping, CS in-house): Q3 2026 GMV up 143% quarter on quarter, September about 20x year on year; absolute GMV undisclosed. — [byline 2026-11-04](https://byline.network/2026/11/04_musinsa-3/) [search]. From 2026-02-23 the base commission is a flat 15% and the processing fee rose from KRW 5,000 to 7,000. — [무신사 뉴스룸](https://newsroom.musinsa.com/newsroom-menu/2026-0213) [search]
- 무신사 is closing its 솔드아웃 resale marketplace (2026-12) to consolidate on 유즈드. — [sibna](https://sibna.kr/today/board/645-2026%EB%85%84-12%EC%9B%94-1%EC%9D%BC-%EC%86%94%EB%93%9C%EC%95%84%EC%9B%83-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%A2%85%EB%A3%8C) [search; weak source]

Platforms' own services
- 번개장터 launched 바로팔기/판매맡기기 (buy-back and consignment from 3 photos; luxury, street, digital) in October 2024. — [유니콘팩토리](https://www.unicornfactory.co.kr/article/2024101609341940144) [search]. It later stopped new 번개케어 and consignment intake for street/sneakers to focus on luxury (article year not confirmed). — [아이뉴스24](https://inews24.com/view/2031163) [search]. It launched 번개견적, a free buy-quote comparison (August 2026). — [디지털데일리](https://m.ddaily.co.kr/page/view/2026080609390446966) [search]
- 당근 added AI listing writing (May 2025) and later multi-item posting that splits many photos into separate listings; 중고나라 opened photo-to-title/category/description AI to all sellers (60%+ of new sellers used it, registration time down 15%). — [EBN](https://www.ebn.co.kr/news/articleView.html?idxno=1684234) [search]
- 당근 expanded its parcel-trade 바로구매 nationwide in March 2026. — [전자신문 2026-12-02](https://www.etnews.com/20261202000105) [search]
- 중고나라 is ending its pro-seller commerce business (2026-12-31) and its convenience-store pickup, while adding post-office door pickup ("문앞택배"). — [디지털데일리 2026-12-02](https://www.ddaily.co.kr/page/view/2026120214522531844) [search]

Listing / cross-listing tools
- Third-party Windows macro programs auto-post to 번개장터 (one advertises 50 per day / 1,000 per month, KRW 35,000 for 30 days, Excel bulk upload). Legality and platform permission are not addressed by the vendors. — [ckm-marketing](https://ckm-marketing.kr/19/?bmode=view&idx=17471965), [ckm-marketing](https://ckm-marketing.kr/20/?bmode=view&idx=17460256) [search]; freelance build services are also sold. — [크몽](https://kmong.com/gig/537169) [search]
- Buyer-side aggregators exist (e.g. 모아줌 searches six platforms and AI-scores prices); these do not list for sellers. — [매일신문 2026-07-31](https://www.imaeil.com/page/view/2026073115162841286) [search]
- 사방넷 (650 malls claimed) and 플레이오토 are business-seller multi-mall tools at about KRW 150,000 per month; no 당근/번개장터 integration was found. — [automata](https://automata.inc/blog/multi-channel-order-management/), [sweep](https://www.sweepingoms.com/blog/sellers-automation-tools-comparison) [search]

### Inferences
- The unfilled slot is "AI prepares one clean listing set and the user publishes it on several C2C platforms, with sold-status tracking". The platforms' free in-app AI writing erodes the value of text generation alone, so value must come from multi-platform preparation, pricing and inventory management.
- Consignment players compete on removing all labor and charge commission plus processing fees; a software-only tool competes on price and speed, not on handling.
- 리클's rehabilitation and 번개장터's category pullback suggest physical pickup-and-process models have hard unit economics, especially outside high-value items.

### Gaps
- No 2026 GMV, revenue or profitability for 차란; no 리클 acquirer/price confirmed.
- No official evidence either way on a 당근-run proxy-selling service (none found).
- Absence of a Korean cross-listing service rests on limited searches; app stores were not systematically checked.
- No shutdown or legal action against the Korean macro-program vendors was researched.
