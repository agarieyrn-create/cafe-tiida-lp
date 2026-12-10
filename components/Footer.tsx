import { site } from "@/data/site";

const links = [
  { href: "#about", label: "お店のこと" },
  { href: "#menu", label: "メニュー" },
  { href: "#gallery", label: "写真" },
  { href: "#access", label: "アクセス" },
  { href: "#faq", label: "よくある質問" },
  { href: "#reserve", label: "ご予約" },
];

export default function Footer() {
  return (
    <footer className="bg-umi-deep pt-16 pb-10 text-suna/75">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-mincho text-[1.35rem] tracking-[0.12em] text-suna-light">
              {site.name}
            </p>
            <p className="mt-1 text-[9px] tracking-[0.32em] text-suna/50">{site.nameEn}</p>
            <p className="mt-5 text-[11.5px] leading-[1.95]">
              {site.postal}
              <br />
              {site.address}
              <br />
              <a href={site.telHref} className="mt-2 inline-block text-suna/90 underline decoration-suna/25 underline-offset-4">
                {site.tel}
              </a>
            </p>
          </div>

          <div className="text-[11.5px] leading-[1.95]">
            <p className="text-[9px] tracking-[0.26em] text-suna/45">HOURS</p>
            <p className="mt-3">
              {site.hours}
              <br />
              定休日 {site.closed}
              <br />
              {site.seats}
            </p>
          </div>

          <nav aria-label="フッターメニュー" className="text-[11.5px] leading-[2.1]">
            <p className="text-[9px] tracking-[0.26em] text-suna/45">MENU</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-suna-light">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-4 flex gap-4 text-[10.5px] tracking-[0.06em]">
              {site.sns.map((sns) => (
                <li key={sns.label}>
                  <a href={sns.href} className="transition-colors hover:text-suna-light">
                    {sns.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-suna/15 pt-6 text-[10px] tracking-[0.05em] text-suna/50 sm:flex-row sm:items-center sm:justify-between">
          <p>掲載写真はイメージです。</p>
          <p>© {new Date().getFullYear()} {site.nameEn}</p>
        </div>
      </div>
    </footer>
  );
}
