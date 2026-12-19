import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { formatDate, posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "部落格｜和食之道",
  description: "關於日本料理的故事、知識與文化。",
};

export default function BlogPage() {
  return (
    <div className="px-6 pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-14 text-center md:mb-20">
          <p className="text-xs tracking-[0.4em] text-muted uppercase">Journal</p>
          <h1 className="mt-3 text-3xl tracking-[0.3em] md:text-4xl">部落格</h1>
          <span className="mx-auto mt-6 block h-px w-10 bg-accent" />
          <p className="mt-8 text-sm leading-loose tracking-wider text-foreground/70">
            細細品讀，關於和食的故事與心意。
          </p>
        </Reveal>

        <div className="divide-y divide-line border-y border-line">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 100}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-6 py-10 md:grid-cols-[2fr_3fr] md:items-center md:gap-12 md:py-14"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={post.cover}
                    alt={post.coverAlt}
                    placeholder="blur"
                    fill
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p className="flex gap-4 text-xs tracking-[0.2em] text-muted">
                    <span className="text-accent">{post.category}</span>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </p>
                  <h2 className="mt-4 text-xl leading-relaxed tracking-[0.15em] transition-colors group-hover:text-accent md:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-4 text-sm leading-loose text-foreground/75">{post.excerpt}</p>
                  <p className="mt-6 text-xs tracking-[0.3em] text-muted transition-colors group-hover:text-accent">
                    閱讀全文 →
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
