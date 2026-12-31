import Link from "next/link";
import type { ComponentProps } from "react";

export const primaryClass =
  "flex min-h-14 w-full items-center justify-center rounded-2xl bg-accent px-4 text-[17px] font-bold text-white disabled:opacity-50";

export function PrimaryButton(props: ComponentProps<"button">) {
  return <button type="button" {...props} className={primaryClass} />;
}

export function Chip({
  selected,
  ...props
}: ComponentProps<"button"> & { selected: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      {...props}
      className={`min-h-11 flex-1 rounded-xl border px-2 text-sm font-semibold whitespace-nowrap ${
        selected ? "border-accent bg-accent-soft text-accent-strong" : "border-line bg-white text-muted"
      }`}
    />
  );
}

export function TextInput(props: ComponentProps<"input">) {
  return (
    <input
      {...props}
      className="h-12 w-full min-w-0 rounded-xl border border-line bg-white px-3.5 text-base font-normal"
    />
  );
}

export function Tabs<T extends string>({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex gap-1 rounded-2xl bg-track p-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={tab.id === active}
          onClick={() => onChange(tab.id)}
          className={`min-h-11 flex-1 rounded-xl text-[15px] font-semibold ${
            tab.id === active ? "bg-white" : "text-muted"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function Header({
  title,
  back = true,
  children,
}: {
  title: string;
  back?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <header className="flex items-center gap-2 px-4 pt-[calc(env(safe-area-inset-top)+16px)] pb-2">
      {back && (
        <Link href="/" className="flex min-h-11 min-w-11 items-center justify-center text-accent">
          목록
        </Link>
      )}
      <h1 className={`min-w-0 flex-1 truncate font-bold ${back ? "text-xl" : "px-1 text-3xl"}`}>
        {title}
      </h1>
      {children}
    </header>
  );
}

export function BottomBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 mt-auto flex flex-col gap-2 border-t border-track bg-white px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)]">
      {children}
    </div>
  );
}

export function Loading() {
  return <p className="p-6 text-sm text-muted">불러오는 중…</p>;
}

export function ErrorText({ children }: { children: React.ReactNode }) {
  if (!children) return null;
  return (
    <p role="alert" className="rounded-xl bg-warn px-3 py-2 text-sm text-danger">
      {children}
    </p>
  );
}

export function errorMessage(error: unknown): string {
  return error && typeof error === "object" && "message" in error
    ? String(error.message)
    : "알 수 없는 오류가 났어요";
}
