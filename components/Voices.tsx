import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { voices } from "@/data/site";

export default function Voices() {
  return (
    <section className="bg-suna py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Voices"
            title={"来てくださった、\nかたのことば。"}
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-7">
          {voices.map((voice, index) => (
            <Reveal key={voice.name} delay={index * 100}>
              <figure className="flex h-full flex-col rounded-2xl bg-suna-light p-7">
                <p aria-hidden className="font-mincho text-2xl leading-none text-umi/35">
                  “
                </p>
                <blockquote className="jp-lead mt-3 flex-1 text-[12.5px] leading-[2.05] text-ink-soft">
                  <h3 className="mb-2 font-mincho text-[1rem] leading-[1.7] tracking-[0.03em] text-ink">
                    {voice.title}
                  </h3>
                  {voice.body}
                </blockquote>
                <figcaption className="mt-5 border-t border-ink/10 pt-4 text-[10.5px] tracking-[0.08em] text-ink-mute">
                  {voice.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
