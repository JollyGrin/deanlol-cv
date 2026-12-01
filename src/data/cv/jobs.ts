import { SKILL } from "./skill";

export type Job = {
  date: string;
  name: string;
  logo?: string;
  pitch: string;
  role: string;
  skills: string[];
  url?: string;
};

export const JOBS: Job[] = [
  {
    date: "2026",
    name: "Enter The Grid",
    pitch:
      "Front-end lead on a Web3 data platform. Built the self-serve Network Portal, a white-label directory platform, the internal data-admin portal (incl. performance work), the public discovery site (SEO, sitemaps, AI-agent access), an OG-image service and a shared analytics package. Designed an AI-agent workflow that turned tickets into reviewed pull requests.",
    role: "front-end lead",
    skills: [SKILL.NEXTJS, SKILL.REACT, SKILL.TYPESCRIPT, SKILL.GRAPHQL, SKILL.POSTGRES, SKILL.REACTQUERY, SKILL.TAILWIND, SKILL.SHADCN, SKILL.PLAYWRIGHT, SKILL.AIAGENTS],
  },
  {
    date: "2025-26",
    name: "deancafe",
    pitch:
      "Own business: freelance design and front-end development. Largest client Enter The Grid (contract work Jul 2025 – Feb 2026, before joining them as an employee).",
    role: "freelance",
    skills: [SKILL.FIGMA, SKILL.NEXTJS, SKILL.REACT, SKILL.SVELTE, SKILL.TYPESCRIPT, SKILL.NODE, SKILL.POSTGRES, SKILL.PRISMA, SKILL.STRIPE, SKILL.DOCKER, SKILL.RAILWAY],
  },
  {
    date: "2020-25",
    name: "Hyfen",
    url: "https://www.hyfen.eu/",
    logo: "logos/hyfen.jpeg",
    pitch:
      "Fintech agency: web platforms for pension transfers and insurance. Customer-facing flows and forms connected to back-end APIs, built to be reliable and accessible for a broad audience.",
    role: "front-end",
    skills: [SKILL.NEXTJS, SKILL.REACT, SKILL.TYPESCRIPT, SKILL.REACTQUERY, SKILL.CHAKRA, SKILL.PANDA, SKILL.ANGULAR, SKILL.JEST],
  },
  {
    date: "2017-2019",
    name: "NestEgg",
    logo: "logos/nestegg.jpeg",
    url: "https://www.youtube.com/watch?v=KPsXJ7VMdJM",
    pitch:
      "Crowdfund sustainable energy infrastructure (windmills, solar panels) and lower your energy bill from your yields.",
    role: "co-founder",
    skills: [SKILL.FIGMA, SKILL.REACT],
  },
  {
    date: "2015-17",
    name: "Blockchain Education Network",
    url: "https://youtu.be/Jj_DVQ-70lc?si=rJLxP_XOCBSvmrfo&t=643",
    logo: "logos/ben.png",
    pitch:
      "nonprofit organization dedicated to forming a robust network of student groups for blockchain education, development, and innovation.",
    role: "exec director",
    skills: [SKILL.FIGMA],
  },
];
