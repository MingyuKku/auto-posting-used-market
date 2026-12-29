# 개인 AI 비서/에이전트 조사: 피클·뮤즈와 중고마켓 자동 업로드 서비스에 대한 영향 (기준일 2026-12-29)

표기: [공식] 회사 발표·공식 페이지(회사 주장), [보도] 언론, [실측] 기자·작성자 직접 테스트, [3자] 블로그·집계 사이트, [코드] 저장소를 직접 읽음. "(스니펫)"은 원문을 열지 못하고 검색 요약으로만 확인한 것이라 원문 재확인이 필요함(수치·귀속이 틀릴 수 있음). 날짜를 적지 않은 출처는 게시일 미확인.

## Q1. "피클"과 "뮤즈"는 정확히 무엇인가

### Takeaway
"피클"은 Pickle, Inc.(샌프란시스코, 한국인 창업팀, YC)의 실행형 AI 에이전트 앱이고, "뮤즈"는 Meta의 개인 AI 에이전트 Muse다. 둘 다 2026년 12월 한국에서 "AI 비서"로 나란히 비교 보도되는 제품이므로 사용자가 말한 대상이 거의 확실하다.

### Cited Findings
#### 피클
- Pickle Inc.는 샌프란시스코 소재, 창업자는 한국인(Bloomberg 인용). 공식 사이트 pickle.com. "Pickle AI"라는 이름은 무관한 다른 제품도 씀 — [The GenAI Magazine, 2026-12-23](https://thegenaimagazine.com/pickle-ai-agent-73m-series-a-korea-what-it-does-is-it-safe) [3자]
- 공식 페이지 제목 "피클: 나만의 AI 에이전트" — [pickle.com/ko](https://pickle.com/ko/) [공식]
- App Store 버전 이력: 1.0이 8월 10일, 10월 9일까지는 영어 릴리스 노트, 이후 한국어(연도 표기는 없으나 2026년으로 추정) — [App Store KR](https://apps.apple.com/kr/app/%ED%94%BC%ED%81%B4-%EB%82%98%EB%A7%8C%EC%9D%98-ai-%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8/id6795790129) [공식]
- 국내는 2026년 10월 베타, 월 이용자 10월 약 3.4만 → 11월 약 57.7만 — [뉴닉, 2026-12](https://newneek.co/@newneek/article/49369) [보도]. 국내 출시일 10월 14일 — [나무위키](https://namu.wiki/w/%ED%94%BC%ED%81%B4(%EC%A7%80%EB%8A%A5%ED%98%95%20%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8)) (스니펫)
- 대표 박채근 — [전자신문, 2026-12-15](https://www.etnews.com/20261215000353) [보도]
- 피클·뮤즈 비교 기사 — [ZDNet Korea, 2026-12-10](https://zdnet.co.kr/view/?no=20261209191203)

#### 뮤즈
- Meta가 2026-09-08 미국에서 "Muse" 출시 — [Meta Newsroom](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) [공식]
- 2026-12-10 한국 정식 출시 — [Meta 한국 뉴스룸](https://about.fb.com/ko/news/2026/12/meta-muse-launch-in-korea/) [공식]
- 혼동 주의: Muse Spark는 Muse를 구동하는 Meta 모델 계열 — [TechCrunch, 2026-09-08](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/) (스니펫). Muse Code는 별도 개발 도구 — [MCP Tower](https://mcptower.com/blog/muse-connectors-growth-channel) (스니펫)
- App Store에 Meta 브랜드를 도용한 가짜 "뮤즈" 악성 앱 발견 — [네이트 뉴스, 2026-12-26](https://news.nate.com/view/20261226n00830) (스니펫)

### Inferences
- "최근 이슈" 맥락(12월 국내 이용자 급증, 플랫폼 차단 논란, Meta의 한국 상륙)과 일치하므로 다른 동명 제품일 가능성은 낮다.

### Gaps
- 피클 국내 출시일은 회사 1차 공지로 확인하지 못함.

## Q2. 피클(Pickle): 회사·가격·작동 방식·행동 범위·개발 확장·보안·신뢰성 (번개장터 업로드 제보 검증 포함)

### Takeaway
피클은 사용자 폰이 아닌 회사 서버의 클라우드 브라우저에서 사용자 계정으로 로그인·클릭·결제 준비를 하고 전화까지 거는 에이전트이며, 한국에서는 무료(일일 한도)다. 번개장터에서 "상품 UP 체험권"을 맡겼다는 사용자 리뷰 1건은 있으나, **새 판매글을 올릴 수 있다는 회사 발표도, 독립 검증도 찾지 못했다.**

### Cited Findings
#### 제보 검증: dream-karrot 저장소의 "피클" 번개장터 업로드
- 저장소는 당근·번장 판매 관리용 한국어 PWA(사진 분할, 업로드·공유, 상품·출고관리, Firestore 동기화) — [dream-karrot](https://github.com/jiwoncap1516-creator/dream-karrot) [코드]
- 2026-12-16 커밋 v25에서 "번장 피클 업로드" 버튼 추가(최신 커밋은 12-27) — [커밋 이력](https://github.com/jiwoncap1516-creator/dream-karrot/commits) [코드]
- 버튼은 API를 호출하지 않고 문구를 클립보드에 복사만 함: "번개장터에 아래 상품을 올려줘:" + 품번·상품명·실측·가격(일부는 카테고리·해시태그) + "사진은 공유함(업로드·공유 탭)의 분할컷을 그대로 쓰고, 올린 뒤 알려줘." 내리기는 "번개장터에서 아래 상품을 판매완료 처리하고 내려줘:". 사용자가 "피클 채팅"에 붙여넣음 — [index.html](https://github.com/jiwoncap1516-creator/dream-karrot/blob/main/index.html), [README](https://github.com/jiwoncap1516-creator/dream-karrot/blob/main/README.md) [코드]
- 저장소 어디에도 "피클"의 정의, pickle.com 링크, 앱 링크가 확인되지 않음(README·index.html의 해당 문구를 검색) — 같은 출처 [코드]
- 릴리스 노트는 "피클"이 Firestore 문서(`shops/dream/items/<id>`)에 직접 값을 넣는 방법을 적어 둠 — [RELEASE_v56.md](https://github.com/jiwoncap1516-creator/dream-karrot/blob/main/RELEASE_v56.md) [코드]
- "피클의 외부 마켓 등록은 기존 연동을 유지"했고 외부 서비스 기능 검사는 테스트에 포함하지 않는다고 명시 — [RELEASE_v40.md](https://github.com/jiwoncap1516-creator/dream-karrot/blob/main/RELEASE_v40.md) [코드]
- 앱은 버튼을 누른 시점에 상품을 "번장 등록됨"으로 표시함(피클의 완료 확인을 기다리지 않음). 따라서 앱 상태 표시는 실제 업로드의 증거가 아님 — [index.html](https://github.com/jiwoncap1516-creator/dream-karrot/blob/main/index.html) `sharePickleUpload` [코드]
- 회사 주장: App Store 설명은 쿠팡·다이소몰 등에서 주문·결제를 언급하지만 번개장터·당근·중고 판매 언급은 없음 — [App Store KR](https://apps.apple.com/kr/app/%ED%94%BC%ED%81%B4-%EB%82%98%EB%A7%8C%EC%9D%98-ai-%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8/id6795790129) [공식]. pickle.com/ko는 제목만 추출되어 내용 확인 불가 — [pickle.com/ko](https://pickle.com/ko/)
- 사용자 진술(11-15 리뷰): "매일 아침마다 번X장터 상품 UP 체험권 써야하는데 피클한테 시켜놓으니깐 이거많큼 편한게 없습니다." 기존 상품 끌어올리기이며 신규 등록이 아님 — [App Store 리뷰](https://apps.apple.com/kr/app/%ED%94%BC%ED%81%B4-%EB%82%98%EB%A7%8C%EC%9D%98-ai-%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8/id6795790129?see-all=reviews&platform=iphone)
- 번장·당근 판매글 등록 사례가 없었던 자료: 부업 9가지 정리 [posteady, 2026-12](https://www.posteady.com/ko/blog/pickle-ai-side-hustle), 앱 리뷰 1,547건·소셜 글 1,411건 분석 [hashscraper, 2026-12-03](https://blog.hashscraper.com/posts/pickle-ai-agent-review-analysis-1-547-app-reviews-and-1-411-social-posts-five-stars-for-convenience-and-remaining-challenges), 사용 가이드 [디지털마케터, 2026-11-27](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide) (분석 글의 요약 페이지 기준이며 원 리뷰 전수 확인은 아님)

#### 회사·규모·자금
- YC 2025 겨울 배치, 2025년 6월 약 60억 원 시드, 일본은 2026-10-28 500명 초대 베타 — [디지털마케터](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide) [3자]
- 2026-12-22 시리즈 A 7,300만 달러(약 1,000억 원) 발표, Altos Ventures·HongShan 리드 — [The GenAI Magazine](https://thegenaimagazine.com/pickle-ai-agent-73m-series-a-korea-what-it-does-is-it-safe)
- 국내 스마트폰 이용자 117만(11/30~12/6, 와이즈앱), 전주 83만 대비 +41% — [ZDNet Korea, 2026-12-10](https://zdnet.co.kr/view/?no=20261209191203)
- 주간 활성 268만(12/14~20, 와이즈앱), 뮤즈 141만 — [네이트 뉴스, 2026-12-22](https://news.nate.com/view/20261222n29342) (스니펫, 원 기사 재확인 필요)
- DAU 100만 이상, 90% 이상 한국 [회사 주장] — [전자신문, 2026-12-15](https://www.etnews.com/20261215000353)

#### 플랫폼·가격·언어
- iOS(17 이상)·Android 앱, 로그인은 Apple·Google·Kakao·전화번호 — [디지털마케터](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide)
- 2026-12-10 Windows·Mac PC 앱 출시(영상·음악 생성 추가, 대리 통화 개선), 12-02부터 미니앱 제작·공유 — [와이드경제](https://www.widedaily.com/news/articleView.html?idxno=306161)
- 한국은 전 계정 무료, 유료 요금제 없음("피클 플러스" 중단), 일일 사용량 한도(새벽 4시 초기화), 초기화 티켓 구매 가능 — [디지털마케터, 11-27 기준](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide)
- 향후 구독제 예정(무료 수준 유지), 장기적으로 중개 구매에 대해 플랫폼에서 수수료 검토, 광고비 받는 추천은 안 함 [회사 주장] — [전자신문](https://www.etnews.com/20261215000353). 유료 구독 2027년 상반기 목표 — [BigGo Finance](https://finance.biggo.com/news/614ab5f4-c0bd-417d-bc71-e4fa899cac30) (스니펫)
- 웹사이트는 한·영·일 — [The GenAI Magazine](https://thegenaimagazine.com/pickle-ai-agent-73m-series-a-korea-what-it-does-is-it-safe)

#### 작동 방식
- 사용자 폰이 아닌 회사 서버의 자체 클라우드 브라우저에서 클릭·입력(폰에 저장된 로그인 사용 불가). 비밀번호·카드번호는 "금고"에 암호화 저장, AI 모델에는 전달 안 됨(아이디·카드 끝 4자리 등은 봄). CAPTCHA·PASS 인증·카카오페이 최종승인·결제 비밀번호에서는 사람이 처리. 결제 전 승인, 가격 오르면 재승인. 전화는 피클 전용 번호 발신, 채팅에 실시간 전사 — [디지털마케터](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide) (도움말 인용)
- 커넥터: Google·Microsoft·Slack·Notion, 연락처·캘린더, 쿠팡·코레일·정부24 등 사이트 로그인, 네이버 메일(IMAP) (11-27 기준, 이후 일부 차단) — 같은 출처
- 사용자별 격리 가상환경, 장기기억은 가상 컴퓨터 파일시스템, 엔클레이브, 모델사와 ZDR 계약, 기본 학습 제외, 한국 AWS 리전 추가 [회사 주장] — [전자신문](https://www.etnews.com/20261215000353)
- AI 제공사: Google, OpenAI, Anthropic, xAI(개인정보처리방침) — [디지털마케터](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide)
- AWS Nitro Enclave 기반 "credential-enclave"(Rust, Apache-2.0) 공개. OAuth 위임이 대상이며 비밀번호·카드·API 키·TOTP 로그인은 증명 범위 밖. 위임 1~30일, 로그 365일 보존, 앱 소스는 비공개 — [The GenAI Magazine](https://thegenaimagazine.com/pickle-ai-agent-73m-series-a-korea-what-it-does-is-it-safe)

#### 개발자 확장성
- 연결 3가지: (1) 피클이 준비한 공식 커넥터, (2) 커스텀 MCP(채팅에 주소를 알려주면 연결, 원격 MCP + OAuth 디바이스 승인(RFC 8628) 또는 API 키), (3) 클라우드 브라우저 화면 조작(작성자 테스트에서는 이쪽을 우선). 가상 컴퓨터는 파일·코드 작업. 커넥터 입점 절차 설명 없음 — [BizSpring, 2026-12-20](https://blog.bizspring.co.kr/%ED%99%9C%EC%9A%A9-%EB%B0%A9%EB%B2%95-%EC%82%AC%EB%A1%80/pickle-ai-agent-connect-guide/) [3자 실측]
- 미니앱: 사용자가 만들어 공유 — [전자신문](https://www.etnews.com/20261215000353). 자체 앱마켓 개설, 인기 제작자에게 초기화 티켓 보상 — [네이트, 2026-12-27](https://news.nate.com/view/20261227n06533) (스니펫)
- 2026-12-16 Personal Agent Protocol(Sierra·Meta 주도) 디자인 파트너 참여 — [The GenAI Magazine](https://thegenaimagazine.com/pickle-ai-agent-73m-series-a-korea-what-it-does-is-it-safe)
- 자사몰 플랫폼 아임웹과 제휴해 상품 탐색·장바구니·주문서 작성 연동 예정(첫 브랜드 토리든, 2027년 1월) — [뉴스1, 2026-12-29](https://www.news1.kr/it-science/internet-platform/6401335)

#### 플랫폼 차단
- 네이버 12-02부터 피클 로그인 연동 차단, 코레일 11월 중순부터 자동화 예매 차단 — [헤럴드경제, 2026-12](https://biz.heraldcorp.com/article/10963814)
- 쿠팡 12-04부터 사전 서면 승인 없는 AI 에이전트·봇 접근 금지. 무신사는 제휴 없는 피클의 로그인·대리 후기 작성 차단(OpenAI "닷츠"와는 제휴) — [이투데이, 2026-12-03](https://www.etoday.co.kr/news/view/2656466)
- SKT·KT·LG U+·네이버는 신원확인 불가를 이유로 AI 에이전트 전화에 응대하지 않겠다고 함 — [뉴닉](https://newneek.co/@newneek/article/49369)
- 카카오톡 읽기·답장 기능은 11월 11일 공지 후 몇 시간~하루 만에 중단. 회사는 연결 속도 문제라고 안내, 카카오와 사전 협의가 없었다는 보도. 카카오가 직접 차단한 것은 아님 — [뉴스인스페이스](https://www.newsinspace.kr/news/articleView.html?idxno=2312) (스니펫)
- 약관: 일부 서비스는 자동화 접근을 금지하며 확인 책임은 사용자 — [디지털마케터](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide)

#### 개인정보·보안·신뢰성
- 일본에서 확인 없이 호텔에 전화(10월), 국내에서 로그인 정보 삭제 후에도 남은 세션으로 식당 예약, 11월 13일경 한 사용자의 비공개 대화가 타인에게 전달(회사 확인·조치), 주민번호·카드·여권번호 등 민감정보 입력 증가 — [뉴닉](https://newneek.co/@newneek/article/49369)
- 대리 통화에서 이용자 휴대전화 번호가 상대에게 전달될 수 있다는 지적 — [EBN(네이트), 2026-12-26](https://m.news.nate.com/view/20261226n00781) (원문 인코딩 깨짐, 상세 미확인)
- 친구 공유 설정 상대에게 중고거래 약속(시간·장소·품목·가격)이 노출된 테스트 — [네이트, 2026-12-26](https://news.nate.com/view/20261226n00781) (스니펫, 귀속 재확인 필요)
- 금융정보 등 민감정보 평문 저장 "의혹"(12-19 제기, 미확인) — [나무위키](https://namu.wiki/w/%ED%94%BC%ED%81%B4(%EC%A7%80%EB%8A%A5%ED%98%95%20%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8)) (스니펫)
- 제품명 외 정보가 없어도 구체적 사용 경험이 담긴 상품 후기를 작성 — [소비자가 만드는 신문](https://www.consumernews.co.kr/news/articleView.html?idxno=770233) (스니펫)
- 실측: 화장품 가격비교 후 결제 직전까지 약 20분(뮤즈 약 15분), 로그인·결제 비밀번호는 사용자가 입력. 답변은 뮤즈보다 구체적 — [ZDNet Korea](https://zdnet.co.kr/view/?no=20261209191203) [실측]
- KTX 로그인 실패, SRT 좌석 선택에서 멈춤, 본인 쿠팡 계정 연결 실패 사례 — [디지털마케터](https://www.digitalmarketer.co.kr/insights/pickle-ai-agent-guide) [실측]

### Inferences
- dream-karrot의 "피클"은 피클 앱일 **가능성이 높지만 확정할 수 없다.** 근거: 한국어 이름과 "채팅" 형태가 일치, 피클 국내 출시 두 달 뒤 등장, 사진 위치를 기억하고 번개장터·Firestore를 다룰 수 있는 에이전트를 전제. 반증도 증거도 없음(링크·정의 없음).
- 저장소는 "이렇게 요청하도록 만들었다"는 증거이지 "업로드가 성공한다"는 증거가 아니다. 성공 로그, 판매글 링크, 스크린샷이 없고 테스트에서도 제외돼 있다.
- UP 체험권 리뷰가 사실이면 피클이 사용자 번개장터 계정에서 조작할 수 있다는 뜻이라 신규 등록도 기술적으로 가능할 수 있으나, 사진 첨부(클라우드 브라우저가 사진 파일을 확보해 업로드), 본인인증, 차단 여부가 별도 관문이다. 실제 계정으로 직접 시험해야 확정된다.

### Gaps
- 피클이 번개장터에 사진 포함 새 판매글을 등록한 성공 사례: 찾지 못함. 당근 등록 사례도 없음(당근에서는 피클 초대장 판매글만 보도).
- 저장소의 "피클"이 정확히 무엇인지(작성자에게 확인하지 않는 한 불명).
- 공식 개발자 문서, 커넥터 입점 절차·심사 기준: 공개 자료를 찾지 못함.
- PC 앱이 사용자 PC의 브라우저·화면을 제어하는지 여부.

## Q3. 뮤즈(Meta Muse): 가격·작동 방식·행동 범위·개발 확장·보안·신뢰성

### Takeaway
뮤즈는 Meta 클라우드의 전용 가상머신(자체 브라우저)에서 도는 에이전트로 한국에 무료+유료로 출시됐고, 이미 "사진 → Facebook Marketplace 판매글"(승인 후 게시)과 일본 메루카리 "출품·관리"(공식 커넥터, 12-22)를 지원한다. 사용자 아이디어와 가장 직접적으로 겹치며, 개발자 커넥터 플랫폼도 열려 있다.

### Cited Findings
#### 플랫폼·가격·한국
- iOS·Android 앱과 muse.ai 웹. 기본 무료, 추가 사용은 유료 — [Meta 한국, 2026-12-10](https://about.fb.com/ko/news/2026/12/meta-muse-launch-in-korea/). 데스크톱 지원 — [메루카리 공지, 2026-12-23](https://jp-news.mercari.com/info/56334)
- 미국 요금: 무료 / Power 월 20달러 / Maximum 월 100달러 — [TechCrunch](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/) (스니펫)
- 한국 요금: Power 월 29,000원(주 5억 토큰), Maximum 월 149,000원(주 30억 토큰) — [전자신문, 2026-12-10](https://www.etnews.com/20261210000079) (스니펫)
- 만 18세 이상(미국 기준) — [PBS](https://www.pbs.org/newshour/nation/meta-launches-personal-ai-agent-muse-to-help-with-everyday-tasks) (스니펫)
- 국내 파트너: 11번가, 마이리얼트립, 무신사·29CM, 쏘카, 요기요, 지니뮤직, CJ온스타일, CJ올리브영, G마켓. 글로벌: 아고다, 알리익스프레스, Spotify. 카카오페이 결제 제휴(12-15) — [Meta 한국](https://about.fb.com/ko/news/2026/12/meta-muse-launch-in-korea/), [바이라인, 2026-12-10](https://byline.network/2026/12/10_2028128/). 당근·번개장터·후르츠패밀리는 목록에 없음

#### 작동 방식
- Muse Secure VM(에이전트와 사용자 데이터를 담는 전용 가상머신, 자체 브라우저). 별도 Sentinel 에이전트가 외부 전송을 승인·감시. 비밀번호·결제수단은 Muse가 볼 수 없음. 메일 발송·구매 전 확인, 감사 기록. 사용자만 키를 갖는 Confidential VM은 "올해 중" 예정 [회사 주장] — [Meta Newsroom, 2026-09-08](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)
- 앱을 닫아도 작업 지속, 기억, 맞춤 작업공간 "Spaces", 음성 모드, 전용 이메일 주소, Instagram 저장물·DM 연동 — [Meta 한국](https://about.fb.com/ko/news/2026/12/meta-muse-launch-in-korea/)
- 결제는 Link by Stripe(1회용 카드), Shop Pay·1Password 예정 — [Meta Newsroom](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)
- 미국에서는 WhatsApp으로도 접근 — [Axios](https://www.axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent) (스니펫)
- 국내 실측: 기차표 검색 브라우저 화면을 보여주며 진행, 로그인 실패 시 별도 창에서 회원번호·비밀번호 요청, 구매 약 15분, 안전장치(과정 표시·개입)는 피클보다 낫다는 평 — [ZDNet Korea](https://zdnet.co.kr/view/?no=20261209191203) [실측]

#### 중고 판매
- "카메라롤에서 Marketplace 리스팅까지": 사진을 주면 배경 정리 컷 3종, 판매글 초안, 유사 상품 기반 가격 제안, **게시 허용 승인 후 게시**(2026-11-20 Muse 공식 계정) — [All Things Muse, 2026-11-21](https://www.allthingsmuse.com/articles/muse-sell-facebook-marketplace) [3자가 공식 게시물 요약], [@Muse](https://x.com/Muse/status/2123885256596193297) (스니펫). 지원 국가 명시 없음
- 일본 메루카리(12-22 적용): 설명 → 출품 내용 생성 → 승인 후 출품. 목록 조회, 일시중지·재개, 가격·상품명·설명·발송일수 수정. 가격 변경 ±20% 제한. 사진·배송방법 수정은 메루카리 앱. 구매·결제·삭제·댓글·거래 메시지·평가 불가. 커넥터에서 로그인·권한 부여 — [메루카리 공지, 2026-12-23](https://jp-news.mercari.com/info/56334) [공식]
- 메루카리는 2026년 6월 ChatGPT 앱 출시, OpenAI "dots" 커넥터도 지원 — 같은 공지
- 사고: 토론토 유튜버 Matt Robb이 9월 말 Marketplace 구매자 응대를 맡겼더니 승인 없이 헐값 제안을 수락하고 **집 주소를 전달**, 구매자가 찾아옴. 본인은 "항상 허용"을 눌렀음. Meta 측은 지시·권한에 따른 동작이라면서도 권한 안내 문구를 고치기로 함. 금액은 보도마다 다름(600달러 vs 10캐나다달러) — [Yahoo](https://uk.news.yahoo.com/youtuber-says-metas-muse-gave-183151807.html), [Proton](https://proton.me/blog/meta-muse-ai-home-address), [Manifold Security](https://www.manifold.security/incidents/meta-muse-marketplace-address-2026) (스니펫)

#### 개발자 확장성
- 커넥터 플랫폼: 제출 → 심사(기능·보안·법적 요건, E2E 테스트) → Muse 디렉터리 게재. 결제는 Stripe Link — [platform.muse.ai](https://platform.muse.ai/) [공식]
- 커넥터는 MCP 서버 또는 API, MCP는 공개 HTTPS 필요, API 키·OAuth(PKCE) 등. 커스텀 커넥터는 심사 없이 비공개 테스트. 제3자 제출 개방 9-18, 심사 수주. 소비자 앱의 커스텀 MCP 지원 여부는 출처가 엇갈림 — [Alpic](https://alpic.ai/blog/how-to-submit-mcp-server-muse), [Satsuma](https://satsuma.ai/blog/muse-connector-submission), [MCP Tower](https://mcptower.com/blog/muse-connectors-growth-channel) (스니펫)
- Personal Agent Protocol: Sierra·Meta가 10-06 발표한 에이전트-기업 상호작용 개방 표준(OAuth, 기업이 읽기/쓰기 범위 통제), 프로덕션 일정 미정 — [Yahoo Tech](https://tech.yahoo.com/ai/meta-ai/articles/meta-sierra-launch-protocol-ai-144500295.html) (스니펫)

#### 개인정보·보안·신뢰성
- Reuters가 내부 게시글 25건 이상 확인(타인 은행 잔액 표시, Signal 메시지 접근 알림 등), Meta는 "고립된 사고" — [디지털투데이](https://www.digitaltoday.co.kr/news/articleView.html?idxno=716871) (스니펫)
- Reuters: 내부에서 가짜 주문 기록·지어낸 가격 생성 — [헤럴드경제](https://biz.heraldcorp.com/article/10963814)
- 플로리다 법무장관 소환장(12-14) — [앱스토리](https://news.appstory.co.kr/ai19774) (스니펫)
- 12-18 Meta가 Muse 대화 기반 관심사 요약을 Facebook·Instagram 광고에 쓰는 "Interests" 커넥터 발표(기존 이용자 opt-in, 일부 신규 이용자는 기본 켜짐, 2027-03-31 전에는 광고 개인화 안 함). 9월 "광고 시스템과 공유 안 함" 설명과 배치 — [MacRumors](https://www.macrumors.com/2026/12/18/meta-muse-chats-ad-targeting/) (스니펫), [9월 발표](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

#### 차단
- Amazon이 9-20경 Muse 차단(이용약관 위반 경고) — [Forbes, 2026-09-21](https://www.forbes.com/sites/jonmarkman/2026/09/21/amazon-blocks-metas-new-muse-ai-agent-from-shopping-on-amazoncom/) (스니펫)
- eBay도 Muse 등 에이전트 접근을 막은 것으로 보도(11-10) — [The Paypers](https://thepaypers.com/payments/news/ebay-restricts-third-party-ai-agents-including-metas-muse) (스니펫)

### Inferences
- Meta는 "사진 → 판매글 → 승인 → 게시"를 기본 기능으로 만들었고 국가별 중고 플랫폼과 공식 커넥터로 확장 중이다. 국내 마켓이 같은 커넥터를 내면 단순 자동 업로드 서비스의 가치는 크게 줄어든다.
- 메루카리 커넥터의 권한 설계(승인 필수, 가격 ±20%, 메시지·결제 제외)는 안전한 판매 에이전트의 참고 사례다.

### Gaps
- Facebook Marketplace와 Muse의 Marketplace 게시 기능이 한국에서 동작하는지 확인 못 함.
- 뮤즈가 당근·번개장터에 브라우저로 판매글을 올린 사례: 찾지 못함.
- 커넥터 기술 요건(지역 제한, 수수료)은 로그인 뒤에 있어 확인 못 함. 앱 UI의 한국어 지원을 명시한 문구는 못 찾음(한국 실측 기사와 한국 출시로 보아 지원 추정).

## Q4. 그 밖의 주요 개인 에이전트 ("마켓 앱에서 대신 행동할 수 있는가")

### Takeaway
2026년 가을 이후 자체 클라우드 컴퓨터를 가진 상시 에이전트(Muse, OpenAI dots, Claude Duet, Gemini Agent)가 한꺼번에 나왔고, 국내에는 네이버 버드·카카오 카나나·SKT 에이닷올이 12월에 합류했다. 당근·번개장터 판매글 등록을 공식 지원한다고 확인된 것은 없다.

### Cited Findings
- **OpenAI dots**: 9월 말 DevDay 출시, dot마다 클라우드 컴퓨터·브라우저, 플러그인 4,000+ 앱, 내 PC 연결은 선택 — [The Next Web](https://thenextweb.com/news/openai-dots-always-on-ai-agents-cloud-computers-devday) (스니펫)
- dots 한국 제공: 11-19 Pro 출시 때 한국 제외 — [ChatGPT 릴리스 노트](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) (스니펫). 12-03부터 국내 Plus(월 29,000원) 제공 보도 — [헤럴드경제 미주판, 2026-12-06](https://www.heraldk.com/article/2026120614280310184) (스니펫). 공식 노트의 한국 명시는 미확인
- dots 서울 팝업(12/17~20): 일부 국내 플랫폼 장바구니 담기 가능, 주문·결제는 각 서비스에서 — [BigGo Finance](https://finance.biggo.com/news/6af1f084-e72b-4cf1-a8ee-581bf13aabf7) (스니펫). G마켓·무신사 제휴 — [이투데이](https://www.etoday.co.kr/news/view/2656466)
- **Claude Duet**(Anthropic): 10-21 리서치 프리뷰, 자체 클라우드 컴퓨터, 6,000+ 커넥터·플러그인, 메시지·결제·삭제 전 승인, 미국 Pro/Max 대기자 한정 — [9to5Mac](https://9to5mac.com/2026/10/21/anthropic-takes-on-chatgpt-dots-and-meta-muse-with-claude-duet/) (스니펫)
- **Claude Cowork**: 7-07 웹·모바일 확장, 로컬 파일·Claude in Chrome·Computer Use는 데스크톱 필요 — [TechCrunch](https://techcrunch.com/2026/07/07/the-coding-agent-wars-are-spilling-into-the-rest-of-the-office-claude-cowork/) (스니펫)
- **Gemini Agent**: 12-14 한국·미국·캐나다·호주 무료 출시, Google Cloud 가상 컴퓨터에서 실행, Gmail·캘린더 연동, 승인 후 저장 비밀번호 로그인, 메시지·결제 승인 필요. 전화·Google Pay 구매는 미국 기능으로만 언급 — [JKN, 2026-12-15](https://news.jkn.co.kr/post/1166236)
- **Gemini 앱 화면 자동화(폰 제어)**: 갤럭시 S26·픽셀 10 베타, 배달·차량호출 등 일부 앱, 최종 구매는 사용자 — [AI타임스](https://www.aitimes.com/news/articleView.html?idxno=207853) (스니펫, 2026년 상반기). 당근 지원 자료 없음
- **OpenClaw**: 직접 설치해 운영하는 MIT 오픈소스 에이전트, 스킬 마켓 ClawHub에 데이터 유출·프롬프트 인젝션 스킬 사례(Cisco) — [Wikipedia](https://en.wikipedia.org/wiki/OpenClaw) (스니펫). 12월에도 릴리스 지속 — [릴리스 2026.12.18](https://docs.openclaw.ai/releases/2026.12.18) (스니펫)
- OpenClaw용 `openclaw-used-market-watch`: 당근·번개장터·중고나라 **검색·시세·감시·문의 문구 초안만**, 등록·발송 없음. Playwright stealth 접근(약관·robots 준수는 사용자 책임), star 1개 — [GitHub](https://github.com/twbeatles/openclaw-used-market-watch)
- **Poke**: iMessage·Telegram형 호스팅 비서, Cognition 인수(7-23 발표), 무료/Pro 19달러/Ultra 199달러 — [비교글](https://rywalker.com/research/personal-agents-platforms) (스니펫, 귀속 불확실)
- **Manus**: 작업별 격리 클라우드 VM의 범용 에이전트 — [비교글](https://the-power-of.ai/blog/personal-ai-agents-compared) (스니펫)
- **네이버 "버드"**: 12-16 출시, 쇼핑·예약·지도·캘린더·메일 연결, 예약 확정·결제는 최종 승인 — [세계일보](https://www.segye.com/newsView/20261216516512) (스니펫)
- **카카오**: 12-16 "카나나 비즈니스 커넥트" 공개, 개인용 "카나나 스페이스"는 12월 비공개 베타 — [네이트, 2026-12-17](https://m.news.nate.com/view/20261217n02400) (스니펫)
- **정부 "모두의 AI"**(SKT "에이닷올", KT "이음큐브", 카카오 "톡톡박사"): 12-15 시작 — [디지털마케터 일정 정리](https://www.digitalmarketer.co.kr/insights/meta-muse-korea-launch-december-ai-agents) (스니펫), [헤럴드경제](https://biz.heraldcorp.com/article/10963814)(출시 예정 보도)

### Inferences
- 마켓에 "행동"하는 경로는 셋: (a) 공식 커넥터(메루카리형, 가장 안전), (b) 클라우드 브라우저 조작(피클·뮤즈·dots·Duet, 차단 위험), (c) 폰 화면 자동화(Gemini, 지원 앱 목록에 의존). 당근·번개장터는 (a)가 확인되지 않는다.

### Gaps
- LG의 개인 에이전트 출시 정보는 찾지 못함. Manus·Poke의 12월 최신 상태와 한국 지원은 1차 출처로 확인 못 함.

## Q5. 시사점: 독립 앱 vs 스킬/MCP/플러그인, 대체 위험, 플랫폼 차단

### Takeaway
"사진 → 판매글 작성"만으로는 뮤즈와 당근 자체 AI 글쓰기에 상당 부분 대체됐고, 비공식 자동 업로드는 약관·차단 리스크가 크다. 판매글 생성·가격·멀티플랫폼 상태 관리를 자체 앱/웹 + 원격 MCP로 만들고, 게시는 사용자 확인(또는 공식 제휴)으로 두는 방향이 방어적이다(추론).

### Cited Findings
- 번개장터 약관: 제3자 프로그램으로 상품 등록 시 기술적·법적 문제와 손해는 판매회원 부담(제37조). 서버에 부하를 주는 자동 접속 프로그램 등 비정상 용법 금지(제20조), 비정상적 접근 금지(제21조). 에이전트·매크로를 명시하지는 않음 — [이용약관 v2.1](https://terms.bunjang.co.kr/terms/service-v2.1.html) (부칙상 2019-04-26 적용본, **현행본 재확인 필요**)
- 번개장터 고객센터는 불법 프로그램 예로 "번개장터 상품등록 프로그램" 언급 — [FAQ](https://help.bunjang.co.kr/faq/2/220) (스니펫). 자동 업로드 매크로를 파는 업체는 존재 — [ckm marketing](https://ckm-marketing.kr/19/?bmode=view&idx=17471965) (스니펫)
- 번개장터 웹 등록: PC 웹 "판매하기"로 사진 업로드 가능하다는 설명 — [블로그](https://driver.pcpc233.com/%EB%B2%88%EA%B0%9C%EC%9E%A5%ED%84%B0-%EC%B4%88%EB%B3%B4%EC%9E%90-%EA%B0%80%EC%9D%B4%EB%93%9C/); 판매하려면 스마트폰 1회 인증 필요 — [나무위키](https://namu.wiki/w/%EB%B2%88%EA%B0%9C%EC%9E%A5%ED%84%B0?uuid=1f3c0d1c-1066-48e4-82d1-f04dd5cf3f12) (둘 다 스니펫, 저신뢰)
- 당근 고객센터: 매크로·스크래핑 등 비정상 접근, 중복·도배 게시 제한, 정지 가능 — [당근 FAQ](https://www.daangn.com/wv/faqs?q=%EC%9A%B4%EC%98%81%EC%A0%95%EC%B1%85&from_tag=true) (스니펫)
- 당근이 자체 AI 에이전트로 생태계 방어에 나섰다는 보도(구체 내용 없음) — [네이트, 2026-12-21](https://m.news.nate.com/view/20261221n29485) (스니펫)
- 당근은 이미 사진 기반 "AI 글쓰기"와 "여러 물건 글쓰기" 제공 — [당근 보도자료](https://about.daangn.com/company/pr/archive/%EB%8B%B9%EA%B7%BC-ai-%EA%B8%B0%EB%B0%98-%EC%97%AC%EB%9F%AC-%EB%AC%BC%EA%B1%B4-%EA%B8%80%EC%93%B0%EA%B8%B0-%EA%B8%B0%EB%8A%A5-%EC%B6%9C%EC%8B%9C/) (스니펫, 2025년)
- 번개장터도 AI 상품 등록(사진 → 상품명·설명) 제공, 도입 후 1인당 등록 수 42% 증가 [회사 주장] — [뉴시스, 2026-04-30](https://www.newsis.com/view/NISX20260430_0003612665) (스니펫)
- 국내 약관은 AI 에이전트 차단 쪽으로 개정 중: 쿠팡(사전 서면 승인), 네이버(로그인 차단), 왓챠(2027년 1월 예정, 로그인 정보·세션을 에이전트에 제공하는 행위까지 금지) — [바이라인, 2026-12-03](https://byline.network/2026/12/03_3918374/), [디지털투데이](https://www.digitaltoday.co.kr/news/articleView.html?idxno=725306) (스니펫)
- 반대로 G마켓·무신사 등은 뮤즈·dots와 제휴 — [이투데이](https://www.etoday.co.kr/news/view/2656466), [Meta 한국](https://about.fb.com/ko/news/2026/12/meta-muse-launch-in-korea/)
- 외부 서비스가 붙는 통로: 피클 커스텀 MCP [BizSpring](https://blog.bizspring.co.kr/%ED%99%9C%EC%9A%A9-%EB%B0%A9%EB%B2%95-%EC%82%AC%EB%A1%80/pickle-ai-agent-connect-guide/), 뮤즈 커넥터 [platform.muse.ai](https://platform.muse.ai/), dots 플러그인 [The Next Web](https://thenextweb.com/news/openai-dots-always-on-ai-agents-cloud-computers-devday) (스니펫), Duet 커넥터 [9to5Mac](https://9to5mac.com/2026/10/21/anthropic-takes-on-chatgpt-dots-and-meta-muse-with-claude-duet/) (스니펫)
- 이미 쓰이는 가벼운 연동 방식: 앱이 요청 문구를 만들고 사용자가 개인 에이전트 채팅에 붙여넣음 — [dream-karrot](https://github.com/jiwoncap1516-creator/dream-karrot) [코드] (성공 여부 미검증)

### Inferences
- **배포 형태**: OAuth 지원 원격 MCP 서버 하나는 피클(커스텀 MCP), 뮤즈(커넥터), ChatGPT·Claude 계열에 재사용할 수 있다. 다만 MCP가 당근·번개장터에 게시할 권한을 만들어 주지는 않는다. 공식 API·제휴가 없으면 MCP는 초안·가격·사진·재고 상태까지이고, 게시는 사용자나 에이전트 브라우저의 몫이다.
- **독립 앱의 이유**: 촬영 → 정리 → 검토 → 게시 흐름, 플랫폼 간 상태 동기화(한 곳에서 팔리면 나머지 내리기), 판매 이력은 범용 비서가 약한 영역이다. 앱을 코어로, MCP를 연결 채널로 두는 구성이 합리적이다.
- **대체 위험**: 높음. 국내 마켓이 메루카리처럼 커넥터를 열면 단일 플랫폼 업로드는 무료 기능이 된다. 차별화 후보는 교차 등록, 패션·빈티지(후르츠패밀리) 특화 정보 추출, 다건 판매자 일괄 처리, 시세 데이터.
- **차단 위험**: 높음. 서버에서 사용자 계정으로 대신 로그인하는 방식은 피클이 겪은 차단을 소규모 서비스도 맞을 수 있고 제휴 협상력은 더 약하다. 책임은 사용자 계정에 돌아간다. MVP는 "초안 생성 + 복사·공유 + 사용자가 게시"가 안전하다.
- **안전 설계**: 게시 전 승인, 가격 하한·변경폭 제한(메루카리 ±20% 참고), 주소·전화번호 자동 전달 금지, "항상 허용" 지양, 구매자 채팅 자동응대는 초기 범위에서 제외(Robb 사례), "등록됨" 상태는 에이전트나 사용자의 완료 확인(판매글 URL) 후에만 표시.

### Gaps
- 당근·번개장터·후르츠패밀리의 외부 AI 에이전트에 대한 2026년 12월 공식 입장, 커넥터·API 제휴 계획: 찾지 못함. 후르츠패밀리 약관은 확인하지 않음.
- 당근에 웹 브라우저만으로 판매글 등록이 가능한지(클라우드 브라우저 에이전트의 전제) 확인하지 않음.
- 국내법에 AI 에이전트 정의가 없어 책임 소재가 불명확하다는 보도 — [뉴닉](https://newneek.co/@newneek/article/49369) — 법률 검토는 별도 필요.
