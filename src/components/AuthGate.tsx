"use client";

import type { Session } from "@supabase/supabase-js";
import { use, useEffect, useState, type FormEvent } from "react";
import { browser } from "react-dom";
import { isConfigured, supabase } from "@/lib/supabase";
import { Loading, PrimaryButton, TextInput } from "./ui";

export function AuthGate({ children }: { children: React.ReactNode }) {
  // 로그인 정보가 브라우저에만 있으므로 서버에서는 그리지 않는다.
  use(browser());

  if (!isConfigured) {
    return (
      <p className="p-6 text-sm leading-6">
        Supabase 주소와 키가 없어요. README 의 안내대로 <code>.env.local</code> 을 채워 주세요.
      </p>
    );
  }
  return <SessionGate>{children}</SessionGate>;
}

function SessionGate({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    const { data } = supabase().auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <Loading />;
  if (session === null) return <LoginForm />;
  return children;
}

function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const { error } = await supabase().auth.signInWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (error) {
      setError("이메일이나 비밀번호가 맞지 않아요.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4 px-5 pt-24">
      <h1 className="text-2xl font-bold">중고 판매 도우미</h1>
      <label className="flex flex-col gap-2 text-sm font-bold">
        이메일
        <TextInput type="email" name="email" autoComplete="username" required />
      </label>
      <label className="flex flex-col gap-2 text-sm font-bold">
        비밀번호
        <TextInput type="password" name="password" autoComplete="current-password" required />
      </label>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <PrimaryButton type="submit" disabled={busy}>
        로그인
      </PrimaryButton>
    </form>
  );
}
