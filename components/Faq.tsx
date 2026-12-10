import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { faq, site } from "@/data/site";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-suna-light py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading eyebrow="FAQ" title={"よくある、\nご質問。"} />
              <p className="mt-6 text-[12.5px] leading-[2] text-ink-soft">
                ここにない質問は、お電話でどうぞ。
                <br />
                <a href={site.telHref} className="text-umi underline decoration-umi/30 underline-offset-4">
                  {site.tel}
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {faq.map((item, index) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="mt-1 text-[10px] tracking-[0.2em] text-coral">
                      Q{String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-mincho text-[1rem] leading-[1.75] tracking-[0.03em] text-ink">
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className="relative mt-2 h-3 w-3 shrink-0 text-ink-mute"
                    >
                      <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current" />
                      <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 rotate-90 bg-current transition-transform duration-300 group-open:rotate-0" />
                    </span>
                  </summary>
                  <p className="jp-lead mt-3 pr-8 pl-8 text-[12.5px] leading-[2.05] text-ink-soft">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
