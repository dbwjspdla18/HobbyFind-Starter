"use client";
import { motion, useReducedMotion } from "framer-motion";
import SearchInput, { SearchProps } from "./SearchInput";
export default function Hero(props: SearchProps) {
  const reduced = useReducedMotion();
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0.1 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.45 }}
    >
      <div className="wrap">
        <h1>
          나에게 맞는 <em>새로운 취미</em>를<br />
          발견해 보세요
        </h1>
        <SearchInput {...props} />
      </div>
    </motion.section>
  );
}
