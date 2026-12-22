"use client";
import Link from "next/link";
export default function Missing() {
  return (
    <main className="notice">
      <h1>404 · 페이지를 찾을 수 없어요</h1>
      <Link href="/">전체 취미로 돌아가기</Link>
    </main>
  );
}
