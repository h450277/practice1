"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  /** 移動速度：正數比捲動快（往前浮），負數比捲動慢（往後退） */
  speed?: number;
  /** 螢幕寬度小於這個值時不做視差（例如手機） */
  minWidth?: number;
  className?: string;
};

export default function Parallax({ children, speed = 0.2, minWidth = 0, className = "" }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // 使用者在系統設定「減少動態效果」時就不動
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let offset = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (window.innerWidth < minWidth) {
        offset = 0;
        el.style.transform = "";
        return;
      }
      const rect = el.getBoundingClientRect();
      // 扣掉目前的位移，取得元素原本的位置
      const center = rect.top - offset + rect.height / 2;
      offset = (center - window.innerHeight / 2) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed, minWidth]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
