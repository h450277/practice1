import Image, { type StaticImageData } from "next/image";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import sushi from "../../public/images/sushi.jpg";
import tempura from "../../public/images/tempura.jpg";
import ramen from "../../public/images/ramen.jpg";
import kaiseki from "../../public/images/kaiseki.jpg";
import misoSoup from "../../public/images/miso-soup.jpg";
import unadon from "../../public/images/unadon.jpg";
import sashimi from "../../public/images/sashimi.jpg";
import onigiri from "../../public/images/onigiri.jpg";
import takoyaki from "../../public/images/takoyaki.jpg";
import matchaWagashi from "../../public/images/matcha-wagashi.jpg";
import shiba from "../../public/images/shiba.jpg";

const dishes: {
  kanji: string;
  name: string;
  romaji: string;
  text: string;
  image: StaticImageData;
}[] = [
  {
    kanji: "寿",
    name: "壽司",
    romaji: "Sushi",
    text: "醋飯與當季鮮魚的簡單組合，講究米的溫度、魚的熟成與師傅手中的力道。",
    image: sushi,
  },
  {
    kanji: "天",
    name: "天婦羅",
    romaji: "Tempura",
    text: "薄如蟬翼的麵衣包覆海鮮與時蔬，入口酥脆，保留食材原本的甘甜。",
    image: tempura,
  },
  {
    kanji: "麺",
    name: "拉麵",
    romaji: "Ramen",
    text: "從醬油、味噌到豚骨，一碗湯頭熬煮數小時，是日本各地最日常的溫暖。",
    image: ramen,
  },
  {
    kanji: "懐",
    name: "懷石料理",
    romaji: "Kaiseki",
    text: "依季節編排的套餐，從器皿到擺盤都是一幅畫，體現款待之心。",
    image: kaiseki,
  },
  {
    kanji: "汁",
    name: "味噌湯",
    romaji: "Miso Soup",
    text: "昆布與柴魚熬出的高湯，融入味噌的醇厚，是每一餐不可或缺的開始。",
    image: misoSoup,
  },
  {
    kanji: "鰻",
    name: "鰻魚飯",
    romaji: "Unadon",
    text: "炭火反覆刷上秘傳醬汁烤製，香氣濃郁，鋪在白飯上份外下飯。",
    image: unadon,
  },
];

const moreDishes = [
  { name: "生魚片", romaji: "Sashimi", image: sashimi },
  { name: "飯糰", romaji: "Onigiri", image: onigiri },
  { name: "章魚燒", romaji: "Takoyaki", image: takoyaki },
];

const seasons = [
  { kanji: "春", name: "春", items: "竹筍・櫻花蝦・油菜花" },
  { kanji: "夏", name: "夏", items: "香魚・毛豆・冷素麵" },
  { kanji: "秋", name: "秋", items: "秋刀魚・松茸・栗子" },
  { kanji: "冬", name: "冬", items: "蟹・河豚・關東煮" },
];

function SectionTitle({ en, title }: { en: string; title: string }) {
  return (
    <Reveal className="mb-10 text-center md:mb-14">
      <p className="text-xs tracking-[0.4em] text-muted uppercase">{en}</p>
      <h2 className="mt-3 text-2xl tracking-[0.3em] md:text-3xl">{title}</h2>
      <span className="mx-auto mt-6 block h-px w-10 bg-accent" />
    </Reveal>
  );
}

export default function Home() {
  return (
    <div>
      {/* 主視覺 */}
      <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 pt-24 pb-20">
        <div className="relative flex flex-col-reverse items-center gap-10 md:flex-row md:gap-14 lg:gap-20">
          <Parallax speed={0.08}>
            <div className="flex items-start gap-6 sm:gap-8 lg:gap-12">
              <h1 className="text-3xl leading-relaxed tracking-[0.5em] [writing-mode:vertical-rl] sm:text-4xl lg:text-5xl">
                一汁一菜
              </h1>
              <p className="mt-12 text-base leading-loose tracking-[0.4em] text-foreground/75 [writing-mode:vertical-rl] sm:mt-16 sm:text-lg lg:text-xl">
                品味四季，盡在柴味之中
              </p>
            </div>
          </Parallax>
          <div className="relative">
            {/* 朱紅圓點往前浮、照片往後退，拉出前後層次 */}
            <Parallax speed={0.25} className="absolute -top-2 -right-2 z-10 lg:-top-3 lg:-right-3">
              <span className="block h-12 w-12 rounded-full bg-accent sm:h-16 sm:w-16 lg:h-20 lg:w-20" />
            </Parallax>
            <Parallax speed={-0.12}>
              <Image
                src={matchaWagashi}
                alt="抹茶與和菓子"
                placeholder="blur"
                preload
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, (min-width: 640px) 288px, 256px"
                className="h-64 w-64 rounded-full object-cover sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96"
              />
            </Parallax>
            {/* 柴犬小圓：疊在料理照片左下角，移動速度介於兩者之間 */}
            <Parallax speed={0.12} className="absolute -bottom-4 -left-6 z-10 lg:-bottom-6 lg:-left-10">
              <Image
                src={shiba}
                alt="微笑的柴犬"
                placeholder="blur"
                sizes="(min-width: 1024px) 160px, (min-width: 640px) 128px, 112px"
                className="h-28 w-28 rounded-full border-4 border-background object-cover object-top sm:h-32 sm:w-32 lg:h-40 lg:w-40"
              />
            </Parallax>
          </div>
        </div>
        <p className="absolute bottom-6 text-xs md:bottom-10 tracking-[0.4em] text-muted">
          JAPANESE CUISINE
        </p>
      </section>

      {/* 關於和食 */}
      <section id="about" className="border-t border-line px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl">
          <SectionTitle en="About Washoku" title="何謂和食" />
          <div className="space-y-6 leading-loose sm:text-center tracking-wider text-foreground/80">
            <Reveal>
              <p>
                和食，是日本人代代相傳的飲食文化，
                <br className="hidden md:block" />
                於二〇一三年登錄為聯合國教科文組織無形文化遺產。
              </p>
            </Reveal>
            <Reveal delay={150}>
              <p>
                尊重食材的原味、順應季節的變化、
                <br className="hidden md:block" />
                講究器皿與擺盤的美感，以及對自然的感謝之心——
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p>這些，構成了一桌和食最動人的地方。</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 代表料理 */}
      <section id="dishes" className="border-t border-line bg-white/50 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <SectionTitle en="Dishes" title="代表料理" />
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {dishes.map((dish, i) => (
              <div key={dish.name} className="bg-background">
                <Reveal delay={(i % 3) * 120} className="h-full">
                  <article className="group h-full transition-colors hover:bg-white">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {/* 照片比外框高一些，捲動時在框內緩緩移動 */}
                      <Parallax speed={-0.1} className="absolute inset-x-0 -inset-y-[18%]">
                        <Image
                          src={dish.image}
                          alt={dish.name}
                          placeholder="blur"
                          fill
                          sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </Parallax>
                      <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-full bg-background/90 text-lg transition-colors group-hover:bg-accent group-hover:text-background">
                        {dish.kanji}
                      </span>
                    </div>
                    <div className="p-6 lg:p-8">
                      <h3 className="text-xl tracking-[0.2em]">{dish.name}</h3>
                      <p className="mt-1 text-xs tracking-[0.3em] text-muted uppercase">{dish.romaji}</p>
                      <p className="mt-5 text-sm leading-loose text-foreground/75">{dish.text}</p>
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 日常滋味 */}
      <section className="border-t border-line px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <SectionTitle en="Everyday" title="日常滋味" />
          <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {moreDishes.map((dish, i) => (
              <figure
                key={dish.name}
                className={`w-[72%] shrink-0 snap-center sm:w-[45%] md:w-auto ${i === 1 ? "md:mt-16" : ""}`}
              >
                {/* 平板以上：中間那張和兩側以不同速度移動 */}
                <Parallax speed={i === 1 ? -0.06 : 0.06} minWidth={768}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      placeholder="blur"
                      fill
                      sizes="(min-width: 768px) 320px, (min-width: 640px) 45vw, 72vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-baseline justify-between">
                    <span className="tracking-[0.2em]">{dish.name}</span>
                    <span className="text-xs tracking-[0.3em] text-muted uppercase">{dish.romaji}</span>
                  </figcaption>
                </Parallax>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 四季 */}
      <section id="seasons" className="border-t border-line px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <SectionTitle en="Seasons" title="四季之味" />
          <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4 md:gap-y-16">
            {seasons.map((season, i) => (
              <Reveal key={season.name} delay={i * 150} className="flex flex-col items-center gap-6">
                <span className="text-5xl text-accent/90 md:text-6xl">{season.kanji}</span>
                <p className="text-sm leading-loose tracking-[0.15em] text-foreground/75 [writing-mode:vertical-rl]">
                  {season.items}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 引言：背景照片以較慢速度移動 */}
      <section className="relative overflow-hidden px-6 py-28 text-center text-background md:py-40">
        <Parallax speed={-0.3} className="absolute inset-x-0 -inset-y-[35%]">
          <Image src={kaiseki} alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-foreground/65" />
        <Reveal className="relative">
          <p className="text-2xl leading-loose tracking-[0.4em] md:text-3xl">いただきます</p>
          <p className="mt-4 text-sm leading-loose tracking-[0.2em] text-background/75">
            感謝食材的生命，感謝每一位為這餐付出的人。
          </p>
        </Reveal>
      </section>
    </div>
  );
}
