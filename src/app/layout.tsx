import type { Metadata } from "next";
import { Chiron_GoRound_TC } from "next/font/google";
import "./globals.css";

const goRound = Chiron_GoRound_TC({
  variable: "--font-goround",
  subsets: ["latin"],
  weight: "variable",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "美國地圖大冒險",
  description: "隨機出題，點地圖認識美國的州和城市的小遊戲",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant" className={`${goRound.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
