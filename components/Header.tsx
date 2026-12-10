"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const links = [
  { href: "#about", label: "お店のこと" },
  { href: "#menu", label: "メニュー" },
  { href: "#gallery", label: "写真" },
  { href: "#day", label: "一日の過ごし方" },
  { href: "#staff", label: "スタッフ" },
  { href: "#faq", label: "よくある質問" },
  { href: "#access", label: "アクセス" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const darkText = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || open
            ? "border-b border-ink/10 bg-suna-light/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
          darkText ? "text-ink" : "text-suna-light",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-10">
          <a href="#top" className="flex flex-col leading-none" aria-label="cafe てぃーだ ページ上部へ">
            <span className="font-mincho text-[15px] tracking-[0.14em] md:text-[17px]">
              cafe てぃーだ
            </span>
            <span className="mt-1.5 text-[8px] tracking-[0.32em] opacity-60">
              OKINAWA / ONNA
            </span>
          </a>

          <nav aria-label="メインメニュー" className="hidden items-center gap-7 lg:flex">
            {links.slice(0, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline text-[11.5px] tracking-[0.12em] text-current/85 transition-colors hover:text-current"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserve"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[11.5px] tracking-[0.12em] transition-colors",
                scrolled
                  ? "border-umi bg-umi text-suna-light hover:bg-umi-deep"
                  : "border-suna-light/70 text-suna-light hover:bg-suna-light hover:text-umi-deep",
              )}
            >
              席を予約する
              <span aria-hidden className="text-[10px]">↗</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
          >
            <span className="sr-only">メニュー</span>
            <span
              className={cn(
                "absolute h-px w-6 bg-current transition-all duration-300",
                open ? "rotate-45" : "-translate-y-[6px]",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-6 bg-current transition-all duration-300",
                open ? "scale-x-0 opacity-0" : "opacity-100",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-6 bg-current transition-all duration-300",
                open ? "-rotate-45" : "translate-y-[6px]",
              )}
            />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className={cn(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-suna-light px-6 pt-24 pb-10 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav aria-label="モバイルメニュー" className="flex flex-col">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-ink/10 py-4"
            >
              <span className="font-mincho text-lg tracking-[0.08em] text-ink">
                {link.label}
              </span>
              <span className="text-[10px] tracking-[0.2em] text-ink-mute">
                0{index + 1}
              </span>
            </a>
          ))}
        </nav>

        <a
          href="#reserve"
          onClick={() => setOpen(false)}
          className="mt-8 flex items-center justify-center gap-3 rounded-full bg-umi px-6 py-4 text-sm tracking-[0.12em] text-suna-light"
        >
          テラス席を予約する
          <span aria-hidden>↗</span>
        </a>

        <div className="mt-auto pt-10 text-[11px] leading-[1.9] tracking-[0.06em] text-ink-soft">
          <p>沖縄県国頭郡恩納村瀬良垣1860-3</p>
          <p>8:00 – 17:00 / 木曜定休</p>
          <p className="mt-2 text-ink-mute">098-966-2140</p>
        </div>
      </div>
    </>
  );
}
