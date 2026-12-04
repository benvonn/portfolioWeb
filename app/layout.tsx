import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const terminalFont = localFont({
  src : "./fonts/terminalFont.ttf",
  variable: "--font-terminal-loader",
  display: "swap",
  weight: "200",
})



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${terminalFont.variable}`}
    >
      <meta name="viewport" content="width=device-width, intial-scale=1.0"/>
      <body>{children}</body>
    </html>
  );
}
