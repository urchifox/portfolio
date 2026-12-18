export type Stack = {
  name: string;
  text: string;
};

export const stackName: Record<string, Stack> = {
  html: {
    name: "html",
    text: "HTML",
  },
  pug: {
    name: "pug",
    text: "Pug",
  },
  css: {
    name: "css",
    text: "CSS",
  },
  sass: {
    name: "sass",
    text: "Sass",
  },
  tailwind: {
    name: "tailwind",
    text: "Tailwind",
  },
  js: {
    name: "javascript",
    text: "JavaScript",
  },
  ts: {
    name: "typescript",
    text: "TypeScript",
  },
  react: {
    name: "react",
    text: "React",
  },
  redux: {
    name: "redux",
    text: "Redux",
  },
  jq: {
    name: "jquery",
    text: "jQuery",
  },
  vitest: {
    name: "vitest",
    text: "Vitest",
  },
  playwright: {
    name: "playwright",
    text: "Playwright",
  },
  bem: {
    name: "bem",
    text: "BEM",
  },
  git: {
    name: "git",
    text: "Git",
  },
  github: {
    name: "github",
    text: "Github",
  },
  vite: {
    name: "vite",
    text: "Vite",
  },
  webpack: {
    name: "webpack",
    text: "Webpack",
  },
  gulp: {
    name: "gulp",
    text: "Gulp",
  },
}
