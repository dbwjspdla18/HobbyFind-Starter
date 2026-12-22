"use client";
import Image from "next/image";
import { Bookmark } from "lucide-react";
import { useState } from "react";
import { labels } from "@/data/hobbies";
import type { Hobby } from "@/types/hobby";
export default function HobbyCard({
  item,
  saved,
  toggle,
}: {
  item: Hobby;
  saved: boolean;
  toggle: () => void;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <article className="overflow-hidden bg-white">
      <div className="photo relative overflow-hidden">
        {!failed && (
          <Image
            fill
            src={"/photos/" + item.id + ".webp"}
            alt={item.name}
            onError={() => setFailed(true)}
            className="object-cover"
          />
        )}
        <button
          aria-label={item.name + " 저장"}
          aria-pressed={saved}
          onClick={toggle}
        >
          <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="copy">
        <div className="flex items-center gap-3">
          <h3>{item.name}</h3>
          <span className={item.category}>{labels[item.category]}</span>
        </div>
        <p>{item.description}</p>
      </div>
    </article>
  );
}
