"use client";
import Link from "next/link";
import { Sprout, LayoutGrid, Bike, BookOpen, Palette } from "lucide-react";
import { categories, labels } from "@/data/hobbies";
const icons = {
  all: LayoutGrid,
  sports: Bike,
  intellectual: BookOpen,
  arts: Palette,
};
export default function Header({ current }: { current: keyof typeof labels }) {
  return (
    <header>
      <div className="wrap flex items-center justify-between flex-wrap">
        <Link className="brand flex items-center gap-2" href="/">
          <Sprout size={35} strokeWidth={2.5} />
          HobbyFind
        </Link>
        <nav aria-label="취미 유형" className="flex">
          {(["all", ...categories] as const).map((c) => {
            const Icon = icons[c];
            return (
              <Link
                key={c}
                href={c === "all" ? "/" : "/category/" + c}
                aria-current={current === c ? "page" : undefined}
              >
                <Icon size={18} />
                {labels[c]}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
