import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { reasons } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-suna-light py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title={"海と、畑と、\nゆっくりの時間。"}
            lead="恩納村の瀬良垣で、2016年から営業しています。観光の途中でも、暮らしの途中でも、ふらりと寄れる食堂カフェでありたいと思っています。"
          />
        </Reveal>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {reasons.map((reason, index) => (
            <Reveal key={reason.no} delay={index * 100}>
              <article className="flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={reason.image}
                    alt={reason.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-6 text-[10px] tracking-[0.3em] text-coral">
                  {reason.no}
                </p>
                <h3 className="mt-3 font-mincho text-[1.2rem] leading-[1.65] tracking-[0.04em] text-ink">
                  {reason.title}
                </h3>
                <p className="jp-lead mt-3 text-[12.5px] leading-[2] text-ink-soft">
                  {reason.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
