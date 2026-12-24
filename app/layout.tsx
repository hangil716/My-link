import type { Metadata } from "next";
import { Archivo_Black, Noto_Sans_KR, Silkscreen } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: ["400"],
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "유한길 | MYLINK — Console Edition",
  description: "아이디어를 코드로 구현하는 개발자, 유한길의 프로필 페이지입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${archivoBlack.variable} ${silkscreen.variable} ${notoSansKr.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#5c6ca0] text-[#21242e] selection:bg-[#ecab37] selection:text-[#21242e]">
        {children}
      </body>
    </html>
  );
}
