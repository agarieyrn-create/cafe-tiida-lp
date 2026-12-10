import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { accessNotes, site } from "@/data/site";

export default function Access() {
  return (
    <section id="access" className="scroll-mt-20 bg-suna py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
              <Image
                src="/images/exterior.jpg"
                alt="赤い瓦屋根と白い壁の店の外観、鉢植えのハイビスカス"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="lg:pt-4">
              <SectionHeading eyebrow="Access" title={"海沿いの道から、\n一本入ったところ。"} />

              <dl className="mt-9 space-y-4 border-t border-ink/15 pt-6 text-[12.5px] leading-[1.95] text-ink-soft">
                <div className="flex gap-5">
                  <dt className="w-14 shrink-0 text-[9.5px] tracking-[0.18em] text-ink-mute">住所</dt>
                  <dd>
                    {site.postal}
                    <br />
                    {site.address}
                  </dd>
                </div>
                <div className="flex gap-5">
                  <dt className="w-14 shrink-0 text-[9.5px] tracking-[0.18em] text-ink-mute">電話</dt>
                  <dd>
                    <a href={site.telHref} className="text-umi underline decoration-umi/30 underline-offset-4">
                      {site.tel}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-5">
                  <dt className="w-14 shrink-0 text-[9.5px] tracking-[0.18em] text-ink-mute">時間</dt>
                  <dd>
                    {site.hours}
                    <br />
                    定休日 {site.closed}
                  </dd>
                </div>
                <div className="flex gap-5">
                  <dt className="w-14 shrink-0 text-[9.5px] tracking-[0.18em] text-ink-mute">席</dt>
                  <dd>{site.seats}</dd>
                </div>
                <div className="flex gap-5">
                  <dt className="w-14 shrink-0 text-[9.5px] tracking-[0.18em] text-ink-mute">駐車場</dt>
                  <dd>{site.parking}</dd>
                </div>
              </dl>

              <div className="mt-9 space-y-5 border-t border-ink/15 pt-6">
                {accessNotes.map((note) => (
                  <div key={note.label} className="flex gap-5">
                    <p className="w-14 shrink-0 text-[9.5px] tracking-[0.18em] text-ink-mute">
                      {note.label}
                    </p>
                    <p className="text-[12.5px] leading-[1.95] text-ink-soft">{note.body}</p>
                  </div>
                ))}
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=%E6%81%A9%E7%B4%8D%E6%9D%91%E7%80%AC%E8%89%AF%E5%9E%A3"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-3 rounded-full border border-ink/20 px-6 py-3 text-[11.5px] tracking-[0.1em] text-ink transition-colors hover:border-umi hover:text-umi"
              >
                Google マップで開く
                <span aria-hidden>↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
