import { About, Home, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Hasan",
  lastName: "KAHRAMAN",
  name: `Hasan Gökcan KAHRAMAN`,
  role: "AI-Assisted Developer",
  avatar: "/images/ai-avatar.jpg",
  email: "hgokcankahraman@gmail.com",
  location: "Europe/Istanbul", 
  languages: ["Turkish", "English"], 
  locale: "en", 
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/gokcank",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: person.avatar,
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: "AI-Assisted Android, Linux, and Web developer portfolio",
  headline: <>Yapay zeka asistanları (AI-Assisted) ve modern teknolojilerle fikirleri uçtan uca Android uygulamalarına, Linux masaüstü araçlarına ve web projelerine dönüştürüyorum.</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">AI-Assisted</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured Project
        </Text>
      </Row>
    ),
    href: "/work/fake-hunter",
  },
  subline: <></>,
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: <></>,
  },
  work: {
    display: true, 
    title: "My Process",
    experiences: [
      {
        company: "AI-Assisted App Creation",
        timeframe: "2024 - Present",
        role: "Product Creator",
        achievements: [],
        images: [],
      },
    ],
  },
  studies: {
    display: false, 
    title: "Studies",
    institutions: [],
  },
  technical: {
    display: true, 
    title: "Technical Expertise (via AI)",
    skills: [
      {
        title: "AI Prompting & Logic",
        description: <></>,
        tags: [
          { name: "Prompt Engineering", icon: "brain" },
        ],
        images: [],
      },
      {
        title: "Android Native Development",
        description: <></>,
        tags: [
          { name: "Kotlin", icon: "android" },
          { name: "Jetpack Compose", icon: "layers" },
        ],
        images: [],
      },
      {
        title: "Ad-Free Delivery & Cloud",
        description: <></>,
        tags: [
          { name: "Google Play", icon: "android" },
          { name: "Supabase", icon: "layers" },
        ],
        images: [],
      },
    ],
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `AI-Assisted Android, Linux, and Web projects by ${person.name}`,
};

export { person, social, home, about, work };
