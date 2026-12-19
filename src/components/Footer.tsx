import Link from "next/link";
import { navItems } from "@/lib/nav";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line px-6 pt-16 pb-10 md:pt-20 text-sm text-muted">
      <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        {/* 品牌：平板時橫跨兩欄 */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 tracking-[0.3em] text-foreground">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-sm text-background">
              和
            </span>
            和食之道
          </div>
          <p className="mt-6 leading-loose">
            以簡約的方式，
            <br />
            認識日本料理的四季與心意。
          </p>
        </div>

        {/* 導覽 */}
        <div>
          <p className="text-xs tracking-[0.4em] text-foreground uppercase">Menu</p>
          <ul className="mt-6 space-y-3 tracking-[0.2em]">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 聯絡 */}
        <div>
          <p className="text-xs tracking-[0.4em] text-foreground uppercase">Contact</p>
          <ul className="mt-6 space-y-3 tracking-wider">
            <li>hello@washoku.example</li>
            <li>02-1234-5678</li>
            <li>台北市中山區和風路 1 號</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-5xl flex-col items-center justify-between gap-2 border-t border-line pt-8 text-xs tracking-wider md:flex-row">
        <p>© 2026 和食之道 All rights reserved.</p>
        <p className="tracking-[0.3em]">ごちそうさまでした</p>
      </div>

      <p className="mx-auto mt-6 max-w-5xl text-center text-[11px] leading-relaxed text-muted/80 md:text-left">
        圖片來源：Wikimedia Commons。壽司照片 ©{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Sushi_platter,_Nikko,_Japan.jpg" className="underline hover:text-accent">
          Joli Rumi
        </a>
        ，
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline hover:text-accent">
          CC BY-SA 4.0
        </a>
        ；鰻魚飯照片 ©{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Tokyo_Chikuyotei_Unadon01s2100.jpg" className="underline hover:text-accent">
          663highland
        </a>
        ，
        <a href="https://creativecommons.org/licenses/by/2.5/" className="underline hover:text-accent">
          CC BY 2.5
        </a>
        ；其餘照片為 CC0 公眾領域。
      </p>
    </footer>
  );
}
