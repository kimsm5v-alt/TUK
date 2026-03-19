import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-nunito",
});

const pretendard = localFont({
  src: [
    { path: "../fonts/PretendardVariable.woff2", style: "normal" },
  ],
  variable: "--font-pretendard",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TUK — 교사 전용 AI 메모장",
  description: "생각나면 툭, 정리는 AI가 척.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${nunito.variable} ${pretendard.variable}`}>
      <body className="min-h-dvh bg-[#F0F1F3] font-sans antialiased">
        <div id="app-shell">{children}</div>
      </body>
    </html>
  );
}
