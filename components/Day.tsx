import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { day, site } from "@/data/site";

export default function Day() {
  return (
    <section id="day" className="scroll-mt-20 bg-umi-deep py-20 text-suna-light md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="A Day"
            title={"一日の、\nちいさな区切り。"}
            lead="開店から閉店まで、店の空気はゆっくり変わります。どの時間に来ても、海はすぐそこです。"
            tone="light"
          />
        </Reveal>

        <div className="mt-14 md:mt-20">
          {day.map((item, index) => (
            <Reveal key={item.time} delay={index * 80}>
              <div className="grid gap-3 border-t border-suna/20 py-8 sm:grid-cols-[6rem_1fr] sm:gap-8 md:py-9">
                <p className="font-mincho text-[1.35rem] tracking-[0.06em] text-suna">
                  {item.time}
                </p>
                <div>
                  <h3 className="font-mincho text-[1.1rem] leading-[1.7] tracking-[0.03em] text-suna-light">
                    {item.title}
                  </h3>
                  <p className="jp-lead mt-2 max-w-xl text-[12.5px] leading-[2] text-suna/75">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 border-t border-suna/20 pt-6 text-[11.5px] leading-[1.9] text-suna/70">
            営業時間 {site.hours} / 定休日 {site.closed}（祝日の場合は営業、翌日休み）
          </p>
        </Reveal>
      </div>
    </section>
  );
}
