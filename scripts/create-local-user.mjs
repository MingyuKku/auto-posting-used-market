// 로컬 Supabase에 로그인 계정을 만든다. 실행: pnpm user:local <이메일> <비밀번호>
import { createClient } from "@supabase/supabase-js";

const [email, password] = process.argv.slice(2);
const { API_URL, SECRET_KEY } = process.env;

if (!email || !password) {
  console.error("사용법: pnpm user:local <이메일> <비밀번호(8자 이상)>");
  process.exit(1);
}
if (!/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(API_URL ?? "")) {
  console.error("로컬 Supabase에만 쓸 수 있어요. 먼저 pnpm exec supabase start 를 실행하세요.");
  process.exit(1);
}

const admin = createClient(API_URL, SECRET_KEY, { auth: { persistSession: false } });
const { error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
if (error) {
  console.error(`만들지 못했어요: ${error.message}`);
  process.exit(1);
}
console.log(`${email} 계정을 만들었어요.`);
