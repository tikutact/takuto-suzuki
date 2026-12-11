import type { Metadata } from "next";

// ページごとの title / description / OGP を1か所で組み立てる。
// layout.tsx の openGraph・twitter は、ページ側で書くと**丸ごと置き換わる**（項目ごとの
// 継承はされない）。siteName・locale・type・画像が落ちないよう、ここで全項目を書く。
export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: "TAKUTO SUZUKI",
      locale: "ja_JP",
      type: "website",
      images: [{ url: "/og/default.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og/default.jpg"],
    },
  };
}
