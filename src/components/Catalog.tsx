"use client";
import { useState, useEffect } from "react";
import { Bookmark } from "lucide-react";
import Header from "./Header";
import Hero from "./Hero";
import HobbyGrid from "./HobbyGrid";
import SearchInput from "./SearchInput";
import { hobbies, labels } from "@/data/hobbies";
import type { Category } from "@/types/hobby";
const key = "hobbyfind-saved";
export default function Catalog({ category }: { category?: Category }) {
  const [value, change] = useState("");
  const [only, setOnly] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(ids)) setSaved(ids);
    } catch {
      setTemporary(true);
    }
  }, []);
  function toggle(id: number) {
    const next = saved.includes(id)
      ? saved.filter((n) => n !== id)
      : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }
  const query = value.trim().toLowerCase();
  const items = hobbies.filter(
    (h) =>
      (!category || h.category === category) &&
      (!only || saved.includes(h.id)) &&
      (h.name + " " + h.description).toLowerCase().includes(query),
  );
  const search = { value, change };
  return (
    <>
      <Header current={category || "all"} />
      <main>
        {!category && <Hero {...search} />}
        <section className="wrap pb-16">
          {category && (
            <div className="pt-9">
              <SearchInput {...search} />
            </div>
          )}
          <div className="toolbar flex justify-between items-center">
            <h2 aria-live="polite">
              {query ? "검색 결과" : labels[category || "all"]}{" "}
              <span>{items.length}개</span>
            </h2>
            <button aria-pressed={only} onClick={() => setOnly(!only)}>
              <Bookmark size={17} fill={only ? "currentColor" : "none"} />
              저장한 취미
            </button>
          </div>
          {temporary && <p role="status">현재 화면에서만 저장할 수 있어요.</p>}
          {items.length ? (
            <HobbyGrid {...{ items, saved, toggle }} />
          ) : (
            <div className="notice">
              <h3>
                {query
                  ? "검색 결과가 없어요. 다른 키워드를 입력해 보세요."
                  : "이 목록에 저장한 취미가 없어요."}
              </h3>
              <button
                onClick={() => {
                  change("");
                  setOnly(false);
                }}
              >
                목록 초기화
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
