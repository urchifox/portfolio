import type { Stack } from "./stack";
import { stackName } from "./stack";

type Skill = {
  text: string;
  items: Array<Stack>
};

export const skills: Array<Skill> = [
  {
    text: "Write valid semantic markup and build accessible interfaces",
    items: [
      stackName.html,
      stackName.pug,
    ],
  },
  {
    text: "Build adaptive responsive interfaces, use flex and grid layouts, optimize style systems with custom properties and variables, work with CSS Modules, CSS-in-JS and Tailwind",
    items: [
      stackName.css,
      stackName.sass,
      stackName.tailwind,
    ],
  },
  {
    text: "Write confidently in both TypeScript and vanilla JS, can deal with legacy jQuery, work with asynchronous operations, understand how various algorithms work, know Big O notation, and consider algorithmic complexity when writing code",
    items: [
      stackName.js,
      stackName.ts,
      stackName.jq,
    ],
  },
  {
    text: "Build SPAs with React and Redux Toolkit",
    items: [
      stackName.react,
      stackName.redux,
    ],
  },
  {
    text: "Use Clean Architecture principles to write test-covered code with Vitest unit tests and Playwright end-to-end coverage of user flows",
    items: [
      stackName.vitest,
      stackName.playwright,
    ],
  },
  {
    text: "Split interfaces into reusable and independent components.",
    items: [
      stackName.bem,
    ],
  },
  {
    text: "Work with the GIT version control system, know the main repository commands, and how to work with branches and forks",
    items: [
      stackName.git,
      stackName.github,
    ],
  },
  {
    text: "Experienced with configured build tools (vite, webpack, gulp) and npm packages",
    items: [
      stackName.vite,
      stackName.webpack,
      stackName.gulp,
    ],
  },
];
