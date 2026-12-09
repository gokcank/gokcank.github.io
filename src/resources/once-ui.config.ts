import {
  DisplayConfig,
  RoutesConfig,
  SchemaConfig,
} from "@/types";
import { home, person } from "./content";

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
  schema,
};
