"use client";
import "./globals.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <title>HobbyFind | 취미 탐색</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
