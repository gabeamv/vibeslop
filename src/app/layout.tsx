import type { Metadata, Viewport } from "next";
import { Chango, Rubik } from "next/font/google";
import "./globals.css";

const chango = Chango({ weight: "400", subsets: ["latin"], variable: "--font-chango" });
const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" });

export const metadata: Metadata = {
  title: "Vibeslop",
  description: "Fun vibecoded projects for concepts I eventually wanna learn.",
};

export const viewport: Viewport = { themeColor: "#4a22ff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${chango.variable} ${rubik.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
