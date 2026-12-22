"use client";
import HobbyCard from "./HobbyCard";
import type { Hobby } from "@/types/hobby";
export default function HobbyGrid({
  items,
  saved,
  toggle,
}: {
  items: Hobby[];
  saved: number[];
  toggle: (id: number) => void;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <HobbyCard
          key={item.id}
          item={item}
          saved={saved.includes(item.id)}
          toggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}
