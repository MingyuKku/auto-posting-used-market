import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { AuthGate } from "@/components/AuthGate";
import { Loading } from "@/components/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "중고 판매 도우미",
  appleWebApp: { capable: true, title: "판매도우미", statusBarStyle: "default" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f6f8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto flex min-h-dvh max-w-md flex-col">
          <Suspense fallback={<Loading />}>
            <AuthGate>{children}</AuthGate>
          </Suspense>
        </div>
      </body>
    </html>
  );
}
