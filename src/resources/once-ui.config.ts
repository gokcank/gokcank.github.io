import {
  DisplayConfig,
  FontsConfig,
  RoutesConfig,
  SchemaConfig,
} from "@/types";
import { home, person } from "./content";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const baseURL: string = "https://gokcank.github.io";

const routes: RoutesConfig = {
  "/": true,
  "/about": true,
  "/work": true,
};

const display: DisplayConfig = {
  location: true,
  time: true,
  themeSwitcher: true,
};

const heading = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const fonts: FontsConfig = {
  heading,
  body,
  label: code,
  code,
};

const schema: SchemaConfig = {
  logo: "",
  type: "Person",
  name: person.name,
  description: home.description,
  email: person.email,
};

export {
  display,
  routes,
  baseURL,
  fonts,
  schema,
};
