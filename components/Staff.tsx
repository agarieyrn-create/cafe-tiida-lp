import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { staff } from "@/data/site";

export default function Staff() {
  return (
    <section id="staff" className="scroll-mt-20 bg-suna-light py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Staff"
            title={"ふたりで、\n回しています。"}
            lead="料理とコーヒー、それぞれ担当が違います。気軽に話しかけてください。"
          />
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-14">
          {staff.map((person, index) => (
            <Reveal key={person.name} delay={index * 120}>
              <article className="grid grid-cols-[7.5rem_1fr] gap-5 sm:grid-cols-[10rem_1fr] sm:gap-7">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={person.image}
                    alt={person.alt}
                    fill
                    sizes="(min-width: 640px) 10rem, 7.5rem"
                    className="object-cover"
                  />
                </div>
                <div className="pt-1">
                  <p className="text-[9.5px] tracking-[0.26em] text-umi uppercase">
                    {person.role}
                  </p>
                  <h3 className="mt-2 font-mincho text-[1.2rem] tracking-[0.06em] text-ink">
                    {person.name}
                  </h3>
                  <p className="jp-lead mt-3 text-[12.5px] leading-[2] text-ink-soft">
                    {person.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
