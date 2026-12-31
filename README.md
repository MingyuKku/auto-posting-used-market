# auto-posting-used-market

판매글을 한 번 작성해 당근·번개장터·후르츠패밀리에 올리는 개인용 도구입니다. 등록은 각 마켓 앱에서 직접 합니다. 범위와 화면은 [docs/spec.md](docs/spec.md)에 있습니다.

## 이 Mac에서 실행

Node 22, pnpm, Docker Desktop이 필요합니다.

```bash
pnpm install
pnpm exec supabase start        # DB, 로그인, 사진 저장소 (Docker)
cp .env.example .env.local      # pnpm exec supabase status 의 API URL, Publishable key 입력
pnpm user:local me@example.com 비밀번호8자이상
pnpm dev                        # http://localhost:3000
```

끝낼 때는 `pnpm exec supabase stop`을 실행합니다.

## 휴대폰에서 쓰기

사진 공유와 복사는 HTTPS 주소에서만 되므로 배포가 필요합니다.

1. [Supabase](https://supabase.com)에서 프로젝트를 만듭니다.
2. **Authentication 설정에서 새 사용자 가입(Allow new users to sign up)을 끕니다.** 공개 키는 웹에 드러나므로, 켜 두면 누구나 계정을 만들 수 있습니다.
3. 테이블과 사진 저장소를 만듭니다.
   ```bash
   pnpm exec supabase login
   pnpm exec supabase link --project-ref <프로젝트 ID>
   pnpm exec supabase db push
   ```
4. Authentication의 Users에서 본인 계정을 추가합니다.
5. Vercel에 배포하고 환경 변수 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`를 넣습니다. 비밀 키(secret, service_role)는 넣지 않습니다.
6. 휴대폰에서 주소를 열고 홈 화면에 추가합니다. 아이폰은 Safari의 공유 메뉴, 안드로이드는 Chrome 메뉴에 있습니다.

## 검사

| 명령 | 내용 |
|---|---|
| `pnpm test` | 플랫폼 조건, 설명 조합, 내릴 목록 |
| `pnpm test:db` | 접근 규칙 (로컬 Supabase 필요) |
| `pnpm lint`, `pnpm typecheck` | 코드 검사 |
| `pnpm build` | 배포용 빌드 |
