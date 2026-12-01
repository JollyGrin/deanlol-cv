import { JOBS } from "./jobs";

import { IconType } from "react-icons";
import {
  TbBrandNextjs as IconNext,
  TbBrandGolang as IconGo,
} from "react-icons/tb";
import {
  SiReactquery as IconReactQuery,
  SiChakraui as IconChakra,
  SiFoodpanda as IconPanda,
  SiWagmi as IconWagmi,
  SiReact as IconReact,
  SiDecentraland as IconDecentraland,
  SiThreedotjs as IconThree,
  SiSvelte as IconSvelte,
  SiBlender as IconBlender,
  SiTailwindcss as IconTailwind,
  SiEthereum as IconEthereum,
  SiSolana as IconSolana,
  SiTypescript as IconTypescript,
  SiShadcnui as IconShadcn,
  SiNodedotjs as IconNode,
  SiHono as IconHono,
  SiPostgresql as IconPostgres,
  SiPrisma as IconPrisma,
  SiGraphql as IconGraphql,
  SiStripe as IconStripe,
  SiDocker as IconDocker,
  SiRailway as IconRailway,
  SiCloudflareworkers as IconCloudflare,
  SiVitest as IconVitest,
  SiJest as IconJest,
  SiPlaywright as IconPlaywright,
  SiAnthropic as IconAnthropic,
} from "react-icons/si";
import { TbPlugConnected as IconWebsocket } from "react-icons/tb";
import { LuRainbow as IconRainbowKit } from "react-icons/lu";
import {
  PiAngularLogoBold as IconAngular,
  PiFigmaLogoDuotone as IconFigma,
} from "react-icons/pi";

import { SIDES } from "./side";
import { SKILL } from "./skill";

/** Skills used by at least one job or side project (hovering one highlights them). */
export const SKILLS = () => [
  ...new Set([...SIDES, ...JOBS].map((job) => job.skills).flat()),
];

export const SKILL_GROUPS: { label: string; skills: SKILL[] }[] = [
  {
    label: "front-end",
    skills: [
      SKILL.REACT,
      SKILL.NEXTJS,
      SKILL.TYPESCRIPT,
      SKILL.SVELTE,
      SKILL.TAILWIND,
      SKILL.THREE,
      SKILL.REACTQUERY,
      SKILL.SHADCN,
      SKILL.ANGULAR,
      SKILL.CHAKRA,
      SKILL.PANDA,
    ],
  },
  {
    label: "back-end",
    skills: [
      SKILL.GO,
      SKILL.NODE,
      SKILL.HONO,
      SKILL.POSTGRES,
      SKILL.PRISMA,
      SKILL.GRAPHQL,
      SKILL.WEBSOCKET,
      SKILL.STRIPE,
    ],
  },
  {
    label: "infra & testing",
    skills: [
      SKILL.DOCKER,
      SKILL.RAILWAY,
      SKILL.CLOUDFLARE,
      SKILL.VITEST,
      SKILL.JEST,
      SKILL.PLAYWRIGHT,
    ],
  },
  { label: "ai", skills: [SKILL.AIAGENTS] },
  { label: "design & 3d", skills: [SKILL.FIGMA, SKILL.BLENDER] },
  {
    label: "web3",
    skills: [
      SKILL.ETH,
      SKILL.SOL,
      SKILL.WAGMI,
      SKILL.RAINBOWKIT,
      SKILL.DCL,
    ],
  },
];

export const SKILL_MAP: [string, IconType][] = [
  [SKILL.REACT, IconReact],
  [SKILL.NEXTJS, IconNext],
  [SKILL.TYPESCRIPT, IconTypescript],
  [SKILL.SVELTE, IconSvelte],
  [SKILL.TAILWIND, IconTailwind],
  [SKILL.THREE, IconThree],
  [SKILL.REACTQUERY, IconReactQuery],
  [SKILL.SHADCN, IconShadcn],
  [SKILL.ANGULAR, IconAngular],
  [SKILL.CHAKRA, IconChakra],
  [SKILL.PANDA, IconPanda],
  [SKILL.GO, IconGo],
  [SKILL.NODE, IconNode],
  [SKILL.HONO, IconHono],
  [SKILL.POSTGRES, IconPostgres],
  [SKILL.PRISMA, IconPrisma],
  [SKILL.GRAPHQL, IconGraphql],
  [SKILL.WEBSOCKET, IconWebsocket],
  [SKILL.STRIPE, IconStripe],
  [SKILL.DOCKER, IconDocker],
  [SKILL.RAILWAY, IconRailway],
  [SKILL.CLOUDFLARE, IconCloudflare],
  [SKILL.VITEST, IconVitest],
  [SKILL.JEST, IconJest],
  [SKILL.PLAYWRIGHT, IconPlaywright],
  [SKILL.AIAGENTS, IconAnthropic],
  [SKILL.FIGMA, IconFigma],
  [SKILL.BLENDER, IconBlender],
  [SKILL.ETH, IconEthereum],
  [SKILL.SOL, IconSolana],
  [SKILL.WAGMI, IconWagmi],
  [SKILL.RAINBOWKIT, IconRainbowKit],
  [SKILL.DCL, IconDecentraland],
];
