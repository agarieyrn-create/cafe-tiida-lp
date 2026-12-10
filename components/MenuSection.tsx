import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { menu } from "@/data/site";

function yen(value: number) {
  return `¥${value.toLocaleString("ja-JP")}`;
}

export default function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-20 bg-suna py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Menu"
            title={"島のものを、\n島のやり方で。"}
            lead="価格はすべて税込です。仕入れにより、内容と価格が変わる場合があります。"
          />
        </Reveal>

        <nav aria-label="メニューの分類" className="mt-9 flex flex-wrap gap-2">
          {menu.map((category) => (
            <a
              key={category.id}
              href={`#menu-${category.id}`}
              className="rounded-full border border-ink/15 bg-suna-light px-5 py-2 text-[11.5px] tracking-[0.1em] text-ink-soft transition-colors hover:border-umi hover:text-umi"
            >
              {category.label}
            </a>
          ))}
        </nav>

        <div className="mt-14 space-y-20 md:mt-20 md:space-y-24">
          {menu.map((category) => (
            <div key={category.id} id={`menu-${category.id}`} className="scroll-mt-24">
              <div className="flex flex-col gap-2 border-b border-ink/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="font-mincho text-[1.5rem] tracking-[0.08em] text-ink md:text-[1.75rem]">
                  {category.label}
                  <span className="ml-3 text-[10px] tracking-[0.3em] text-ink-mute uppercase">
                    {category.en}
                  </span>
                </h3>
                <p className="text-[11.5px] leading-[1.8] text-ink-soft sm:text-right">
                  {category.note}
                </p>
              </div>

              <div className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item, index) => (
                  <Reveal key={item.name} delay={(index % 3) * 90}>
                    <article className="group flex h-full flex-col">
                      <div className="relative aspect-[4/3] overflow-hidden bg-suna-deep">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <h4 className="font-mincho text-[1.02rem] leading-[1.6] tracking-[0.03em] text-ink">
                          {item.name}
                        </h4>
                        <span className="shrink-0 text-[12.5px] tracking-[0.02em] text-umi">
                          {yen(item.price)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[9px] tracking-[0.18em] text-ink-mute uppercase">
                        {item.en}
                      </p>
                      <p className="jp-lead mt-3 text-[12.5px] leading-[1.95] text-ink-soft">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Reveal>
          <p className="mt-16 rounded-2xl bg-suna-light px-6 py-6 text-[12px] leading-[2] text-ink-soft">
            朝8時から11時までは、朝食プレート（1,100円）もご用意しています。
            コーヒーのおかわりは無料です。売り切れの際はご容赦ください。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
