"use client";
import { Search, X } from "lucide-react";
import { useRef } from "react";
export type SearchProps = { value: string; change: (v: string) => void };
export default function SearchInput({ value, change }: SearchProps) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div role="search" className="search flex items-center gap-3">
      <Search size={22} />
      <input
        ref={input}
        className="flex-1 min-w-0"
        aria-label="취미 검색"
        placeholder="취미 이름이나 키워드로 검색해 보세요"
        value={value}
        onChange={(e) => change(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") change("");
        }}
      />
      {value && (
        <button
          aria-label="검색어 초기화"
          onClick={() => {
            change("");
            input.current?.focus();
          }}
        >
          <X size={19} />
        </button>
      )}
    </div>
  );
}
