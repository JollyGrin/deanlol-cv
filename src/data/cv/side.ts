import { Job } from "./jobs";
import { SKILL } from "./skill";

export type Side = Job & { video?: string };
export const SIDES: Side[] = [
  {
    date: "2026",
    name: "grove",
    url: "https://jollygrin.github.io/grove/",
    logo: "logos/grove.svg",
    pitch:
      "Open-source orchestrator for AI coding agents: a ticket becomes a git worktree and an autonomous Claude Code worker, and comes back as a reviewed pull request. Routes work to the right model and machine.",
    role: "creator",
    skills: [SKILL.GO, SKILL.AIAGENTS],
  },
  {
    date: "",
    name: "table.place",
    url: "https://table.place",
    logo: "logos/tableplace.png",
    pitch:
      "Board games in the browser with 3D tables: no installs, no accounts. A table is just a link you share.",
    role: "creator",
    skills: [SKILL.SVELTE, SKILL.THREE, SKILL.TYPESCRIPT, SKILL.GO, SKILL.HONO, SKILL.NODE, SKILL.POSTGRES, SKILL.WEBSOCKET, SKILL.DOCKER, SKILL.RAILWAY, SKILL.VITEST],
  },
  {
    date: "2019-now",
    name: "Innkeeper",
    url: "https://innkeeper.link",
    logo: "logos/innkeeper.png",
    pitch: "Metaverse club, streaming artists from across the world",
    role: "founder",
    // video: "thumbvideos/inn.webp",
    skills: [
      SKILL.ETH,
      SKILL.DCL,
      SKILL.BLENDER,
      SKILL.THREE,
      SKILL.WAGMI,
      SKILL.RAINBOWKIT,
      SKILL.REACTQUERY,
      SKILL.CHAKRA,
      SKILL.NEXTJS,
    ],
  },

  {
    date: "",
    name: "Unbrewed",
    url: "https://unbrewed.xyz",
    logo: "logos/unbrewed.png",
    pitch: "Play Unmatched (boardgame) online with 1000+ variant decks",
    role: "founder",
    skills: [SKILL.NEXTJS, SKILL.REACTQUERY, SKILL.CHAKRA, SKILL.SHADCN, SKILL.WEBSOCKET, SKILL.GO, SKILL.POSTGRES, SKILL.CLOUDFLARE, SKILL.VITEST, SKILL.PLAYWRIGHT],
  },
  {
    date: "",
    name: "Spells Bar",
    url: "https://spells.bar",
    logo: "logos/spellsbar.png",
    pitch: "Play Sorcery TCG online against friends & draft",
    role: "founder",
    skills: [
      SKILL.NEXTJS,
      SKILL.REACTQUERY,
      SKILL.PANDA,
      SKILL.WEBSOCKET,
      SKILL.GO,
    ],
  },
  {
    date: "",
    name: "Royal Game of Ur (3d)",
    url: "https://ur3d.dean.lol",
    logo: "logos/ur.png",
    pitch: "Implementing the royal game of ur using svelte & threejs",
    role: "founder",
    skills: [SKILL.THREE, SKILL.SVELTE],
  },
  {
    date: "",
    name: "Teamplay",
    url: "https://demo.teamplay.games/game-events",
    logo: "logos/teamplay.png",
    pitch: "Game agnostic matchmaking tool. Schedule sessions in advance.",
    role: "frontend",
    skills: [SKILL.SOL, SKILL.TAILWIND, SKILL.NEXTJS, SKILL.REACTQUERY],
  },
];
