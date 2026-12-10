import type { Metadata } from "next";
import { Noto_Sans_JP, Shippori_Mincho } from "next/font/google";
import "./globals.css";

const shippori = Shippori_Mincho({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-shippori",
  preload: true,
});

const noto = Noto_Sans_JP({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cafe-tiida-okinawa-l8r94q.freebuff.site"),
  title: "cafe てぃーだ｜沖縄・恩納村の海辺の食堂カフェ",
  description:
    "沖縄県恩納村の海辺にある食堂カフェ「cafe てぃーだ」。島野菜のプレート、沖縄そば、揚げたてサーターアンダギー、シークヮーサーの飲みものを、海を眺めながらどうぞ。朝8時から営業。",
  keywords: [
    "沖縄 カフェ",
    "恩納村 カフェ",
    "恩納村 ランチ",
    "沖縄そば",
    "ゴーヤーチャンプルー",
    "サーターアンダギー",
    "海辺 カフェ",
    "cafe てぃーだ",
  ],
  openGraph: {
    title: "cafe てぃーだ｜海の近くの、小さな食堂カフェ。",
    description:
      "沖縄・恩納村の海辺のカフェ。島の野菜と、ゆっくりの時間を。8:00 - 17:00、木曜定休。",
    type: "website",
    locale: "ja_JP",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${shippori.variable} ${noto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
