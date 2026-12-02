import type { CompanyInfo } from "./companies";
import { companies } from "./companies";

type WorkItem = {
  title: string;
  company: CompanyInfo;
  dateStart: string;
  dateEnd: string;
  tasks: string;
  tools: string;
  progress: Array<string>;
};

export const work: Array<WorkItem> = [
  {
    title: "Frontend developer",
    company: companies.websovet,
    dateStart: "May 2024",
    dateEnd: "present",
    tasks:
      "Build and maintain browser games in a shared codebase across 18 projects. Review code, contribute to architecture, deliver responsive UI with cross-browser and cross-platform compatibility, and implement complex UI animations.",
    tools: "TypeScript, Phaser, HTML, CSS, Vite.",
    progress: [
      "Shipped 5 browser games from concept to production release.",
      "Built a meta-game layer that drives long-term player engagement.",
      "Created a skinning system for releasing branded game variants through build-time configuration.",
      "Designed an internal web-based level editor enabling content managers to create and manage game levels.",
      "Collaborated closely with the UI/UX designer, contributing to interface design decisions and building reusable UI component libraries, improving consistency and maintainability.",
    ],
  },
  {
    title: "Zero-code developer",
    company: companies.grafit,
    dateStart: "January 2022",
    dateEnd: "May 2024",
    tasks:
      "Designed and integrated tools to optimize and automate business processes.",
    tools: "Google Sheets, AppScript, AppSheet, Notion, Bitrix24.",
    progress: [
      "Customized and implemented an HR CRM that improved recruitment and onboarding visibility.",
      "Built an analytics tool for evaluating profitability using project tracking and payroll data.",
      "Developed a product cataloging system and a data storage structure enabling fast product search and filtering for internal use.",
    ],
  },
  {
    title: "Middle / Lead 2D artist",
    company: companies.grafit,
    dateStart: "February 2019",
    dateEnd: "December 2021",
    tasks:
      "Created art content for games, conducted quality control, and delivered final polish.",
    tools: "Adobe Photoshop",
    progress: [
      "Led a team of up to 7 artists, providing feedback, ensuring visual consistency, and defining style guidelines for the project.",
      "Developed and documented a pipeline for 2D animation asset preparation, trained a team of 5, and subsequently delegated quality control responsibilities.",
    ],
  },
];
