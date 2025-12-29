import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AICE/빅분기 모의고사 | Colab 실습",
  description: "IT 자격증 수험서 독자를 위한 Google Colab 기반 모의고사 실습 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
