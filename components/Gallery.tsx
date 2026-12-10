import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { gallery } from "@/data/site";

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-suna-light py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title={"店と、海と、\n食卓のまわり。"}
            lead="テラス席は日没まで開けています。海は、店から歩いて3分です。"
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-3 md:gap-4">
          {gallery.map((photo, index) => (
            <Reveal
              key={photo.image}
              delay={(index % 3) * 80}
              className={index === 0 ? "col-span-2 md:col-span-2" : undefined}
            >
              <div
                className={
                  index === 0
                    ? "relative aspect-[16/9] overflow-hidden"
                    : "relative aspect-square overflow-hidden"
                }
              >
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-[1400ms] hover:scale-[1.04]"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
