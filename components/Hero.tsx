import Image from "next/image";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[92svh] overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="海を望む白い壁のテラス席と、木のテーブルに置かれた冷たい飲みもの"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-umi-deep/55 via-umi-deep/20 to-umi-deep/70" />

      <div className="relative mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-end px-5 pt-28 pb-14 md:px-10 md:pb-20">
        <p className="text-[10px] tracking-[0.4em] text-suna/80">
          {site.area}
        </p>
        <h1 className="mt-5 font-mincho text-[2.1rem] leading-[1.42] font-medium tracking-[0.04em] text-suna-light sm:text-[2.7rem] md:text-[3.4rem]">
          海の近くの、
          <br />
          小さな食堂カフェ。
        </h1>
        <p className="jp-lead mt-6 max-w-md text-[13px] leading-[2] text-suna/85 sm:text-sm">
          島の野菜を、その日のうちに。
          潮の音を聞きながら、ゆっくりの昼ごはんをどうぞ。
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#menu"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-suna-light px-7 py-3.5 text-[12.5px] tracking-[0.12em] text-umi-deep transition-colors hover:bg-suna"
          >
            メニューを見る
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#access"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-suna-light/60 px-7 py-3.5 text-[12.5px] tracking-[0.12em] text-suna-light transition-colors hover:bg-suna-light/10"
          >
            営業時間と地図
          </a>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-y-3 border-t border-suna-light/25 pt-6 text-[11px] tracking-[0.06em] text-suna/80 sm:grid-cols-3">
          <div>
            <dt className="text-[9px] tracking-[0.24em] text-suna/55">OPEN</dt>
            <dd className="mt-1">{site.hours}</dd>
          </div>
          <div>
            <dt className="text-[9px] tracking-[0.24em] text-suna/55">CLOSED</dt>
            <dd className="mt-1">{site.closed}</dd>
          </div>
          <div>
            <dt className="text-[9px] tracking-[0.24em] text-suna/55">TEL</dt>
            <dd className="mt-1">{site.tel}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
