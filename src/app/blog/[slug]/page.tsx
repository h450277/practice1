import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Parallax from "@/components/Parallax";
import { formatDate, getPost, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title}｜和食之道`,
    description: post.excerpt,
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  // 上一篇、下一篇
  const index = posts.findIndex((p) => p.slug === post.slug);
  const others = posts.filter((p) => p.slug !== post.slug);
  const next = posts[index + 1] ?? posts[0];

  return (
    <article>
      {/* 標題 */}
      <header className="px-6 pt-36 pb-12 text-center md:pt-44 md:pb-16">
        <p className="flex justify-center gap-4 text-xs tracking-[0.2em] text-muted">
          <span className="text-accent">{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <h1 className="mx-auto mt-6 max-w-2xl text-2xl leading-relaxed tracking-[0.15em] md:text-4xl md:leading-relaxed">
          {post.title}
        </h1>
        <span className="mx-auto mt-8 block h-px w-10 bg-accent" />
      </header>

      {/* 封面：視差 */}
      <div className="relative mx-auto aspect-[16/9] max-w-5xl overflow-hidden md:px-6">
        <div className="relative h-full overflow-hidden">
          <Parallax speed={-0.15} className="absolute inset-x-0 -inset-y-[15%]">
            <Image
              src={post.cover}
              alt={post.coverAlt}
              placeholder="blur"
              preload
              fill
              sizes="(min-width: 1024px) 976px, 100vw"
              className="object-cover"
            />
          </Parallax>
        </div>
      </div>

      {/* 內文 */}
      <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
        <p className="mb-12 border-l-2 border-accent pl-5 leading-loose tracking-wider text-foreground/75">
          {post.excerpt}
        </p>
        {post.sections.map((section, i) => (
          <section key={i} className="mb-12">
            {section.heading && (
              <h2 className="mb-6 flex items-center gap-4 text-xl tracking-[0.2em]">
                <span className="h-px w-6 bg-accent" />
                {section.heading}
              </h2>
            )}
            <div className="space-y-5 leading-[2.1] tracking-wide text-foreground/85">
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-10 text-sm tracking-[0.2em] sm:flex-row sm:justify-between">
          <Link href="/blog" className="text-muted transition-colors hover:text-accent">
            ← 回到文章列表
          </Link>
          <Link href={`/blog/${next.slug}`} className="text-muted transition-colors hover:text-accent">
            下一篇：{next.title.split("：")[0]} →
          </Link>
        </div>
      </div>

      {/* 其他文章 */}
      <section className="border-t border-line bg-white/50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-10 text-center text-xs tracking-[0.4em] text-muted uppercase">More Stories</p>
          <div className="grid gap-10 sm:grid-cols-2">
            {others.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={p.cover}
                    alt={p.coverAlt}
                    placeholder="blur"
                    fill
                    sizes="(min-width: 640px) 480px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-5 text-xs tracking-[0.2em] text-accent">{p.category}</p>
                <h3 className="mt-2 leading-relaxed tracking-[0.15em] transition-colors group-hover:text-accent">
                  {p.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
