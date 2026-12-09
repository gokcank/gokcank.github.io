import { FontsConfig } from "@/types";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const heading = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const fonts: FontsConfig = {
  heading,
  body,
  label: code,
  code,
};
