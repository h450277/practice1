"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/lib/nav";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 tracking-[0.3em]"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-sm text-background">
            和
          </span>
          和食之道
        </Link>

        {/* 平板、電腦：橫向導覽 */}
        <nav className="hidden gap-8 text-sm tracking-[0.2em] text-muted md:flex lg:gap-10">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 手機：漢堡選單按鈕 */}
        <button
          type="button"
          aria-label={open ? "關閉選單" : "開啟選單"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="relative h-10 w-10 md:hidden"
        >
          <span
            className={`absolute left-2 h-px w-6 bg-foreground transition-transform duration-300 ${open ? "top-1/2 rotate-45" : "top-[14px]"}`}
          />
          <span
            className={`absolute left-2 top-1/2 h-px w-6 bg-foreground transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`absolute left-2 h-px w-6 bg-foreground transition-transform duration-300 ${open ? "top-1/2 -rotate-45" : "top-[26px]"}`}
          />
        </button>
      </div>

      {/* 手機：展開的選單 */}
      <nav
        className={`overflow-hidden border-line bg-background transition-[max-height] duration-300 md:hidden ${open ? "max-h-96 border-t" : "max-h-0"}`}
      >
        <ul className="px-6 py-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 tracking-[0.3em] last:border-none hover:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
