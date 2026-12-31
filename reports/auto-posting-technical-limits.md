# 자동 글쓰기의 기술적 한계

준비한 글과 사진을 당근·번개장터·후르츠패밀리에 자동으로 올릴 수 있는지 정리했습니다 (2026-12-31 기준). 약관 근거는 [플랫폼별 자동 게시 약관](platform-automation-terms.md)에 있습니다.

## 요약

- 아이폰은 앱을 만들어도 휴대폰만으로는 마켓 앱을 자동 조작할 수 없습니다.
- 안드로이드는 방법이 있지만 세 마켓 앱에서 시험하지 않았습니다.
- 번개장터는 웹 등록 화면이 있어 추가 확인이 필요합니다.

## 방식별

| 방식 | 당근 | 번개장터 | 후르츠 |
|---|---|---|---|
| 웹앱(PWA)이 대신 등록 | 안 됨 | 안 됨 | 안 됨 |
| 아이폰 앱이 마켓 앱 조작 | 안 됨 | 안 됨 | 안 됨 |
| 안드로이드 앱이 마켓 앱 조작 | 시험 안 함 | 시험 안 함 | 시험 안 함 |
| Mac에 연결해 아이폰 조작 | 시험 안 함 | 시험 안 함 | 시험 안 함 |
| 등록 API | 찾지 못함 | 공개 API에 등록 기능 없음 | 찾지 못함 |
| 웹 화면에 자동 입력 | 글쓰기 버튼을 찾지 못함 (PC 너비만 확인) | 확인 필요 | 웹 등록은 사업자 전문 판매자만 |

## 이유와 근거

| 이유 | 근거 |
|---|---|
| 아이폰의 외부 앱은 서로 격리되어 다른 앱의 정보를 가져오거나 바꾸지 못함 | [Apple 보안 문서](https://support.apple.com/guide/security/security-of-runtime-process-sec15bfe098e/web), [심사 지침 2.5.2](https://developer.apple.com/app-store/review/guidelines/) |
| 웹앱은 브라우저 안에서 실행되므로 다른 앱을 조작할 수 없음 | 위 문서로 추론 |
| 웹 공유는 HTTPS에서 버튼을 눌렀을 때만 됨 | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share) |
| 받는 앱이 공유 확장에 받을 형식과 개수를 정함 | [Apple 확장 안내](https://developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/ExtensionScenarios.html) (2017년 이후 갱신 없음) |
| Mac으로 아이폰을 조작하려면 Xcode와 개발자 모드가 필요 | [Appium 안내](https://appium.github.io/appium-xcuitest-driver/latest/getting-started/device-setup/) |
| 무료 Apple 계정으로 설치한 앱은 7일 뒤 만료 | [Apple 멤버십 비교](https://developer.apple.com/support/compare-memberships/) |
| 안드로이드는 접근성 서비스로 다른 앱을 누르고 글을 입력할 수 있음 | [접근성 서비스](https://developer.android.com/guide/topics/ui/accessibility/service), [ACTION_SET_TEXT](https://developer.android.com/reference/android/view/accessibility/AccessibilityNodeInfo) |
| 번개장터 Open API 목록에는 상품 조회만 있고 등록·수정·삭제가 없음 | [API 목록](https://api.bgzt.guide/llms.txt) (목록만 확인) |
| 후르츠 웹 등록은 사업자 전문 판매자만 됨 | [고객센터](https://intercom.help/fruits-family-co/ko/articles/11977919) |
| 앱 내부 통신을 흉내 내는 방식은 검토에서 제외. 당근이 API 비정상 호출을 금지함. 기술적으로 불가능하다는 뜻은 아님 | [당근 정리](daangn-policy.md) |

## 아이폰 공유 시험 (2026-12-31, 사용자)

- 사진이나 메모 글을 당근에 공유하면 채팅 화면이 열립니다.
- 사진 2~4장을 당근에 공유하는 방법은 찾지 못했습니다.
- 따라서 당근은 공유로 판매글을 만들 수 없습니다. 당근 글쓰기 화면에서 앨범 사진을 고르고 글은 칸마다 붙여넣어야 합니다.

같은 공유 창을 쓰므로 네이티브 앱을 만들어도 결과는 같을 것으로 봅니다.

## 확인하지 않은 것

- 번개장터·후르츠 앱이 공유한 사진으로 판매글 화면을 여는지
- 아이폰 Safari에서 번개장터 [상품 등록 화면](https://m.bunjang.co.kr/products/new)을 쓸 수 있는지. PC에서는 모바일 기기 인증 창이 떴습니다 ([번개장터 정리](bunjang-policy.md)).
- 된다면 [Userscripts](https://github.com/quoid/userscripts) 확장(App Store)으로 칸, 사진, 등록까지 자동화되는지
- 안드로이드에서 세 마켓 앱의 화면을 자동 조작 도구가 읽을 수 있는지, 공유 동작이 다른지
