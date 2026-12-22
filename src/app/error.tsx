"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="notice">
      <h1>취미 목록을 불러오지 못했어요.</h1>
      <button onClick={reset}>다시 시도</button>
    </main>
  );
}
