import type { IconType } from "react-icons";
import {
  SiAmazonaws,
  SiAstro,
  SiCounterstrike,
  SiCsharp,
  SiDocker,
  SiDotnet,
  SiExpo,
  SiFigma,
  SiGo,
  SiGraphql,
  SiJavascript,
  SiMicrosoftazure,
  SiMicrosoftsqlserver,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiRailway,
  SiReact,
  SiStripe,
  SiTailwindcss,
  SiThreedotjs,
  SiTrpc,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";

interface Skill {
  name: string;
  icon?: IconType;
  color?: string;
}

const groups: { title: string; skills: Skill[] }[] = [
  {
    title: "AI",
    skills: [
      { name: "Claude Code" },
      { name: "Claude API" },
      { name: "MCP" },
      { name: "Higgsfield" },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "C#", icon: SiCsharp, color: "#9B4F96" },
      { name: "Go", icon: SiGo, color: "#00ADD8" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "SQL" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "Expo", icon: SiExpo },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Astro", icon: SiAstro, color: "#BC52EE" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "shadcn/ui" },
      { name: "Three.js", icon: SiThreedotjs },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Convex" },
      { name: "ASP.NET Core", icon: SiDotnet, color: "#512BD4" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "SQL Server", icon: SiMicrosoftsqlserver, color: "#CC2927" },
      { name: "Valkey" },
      { name: "WebSockets" },
      { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
      { name: "tRPC", icon: SiTrpc, color: "#2596BE" },
      { name: "Prisma", icon: SiPrisma },
      { name: "Drizzle" },
      { name: "Stripe", icon: SiStripe, color: "#008CDD" },
      { name: "Resend" },
    ],
  },
  {
    title: "Infrastructure",
    skills: [
      { name: "Vercel", icon: SiVercel },
      { name: "Railway", icon: SiRailway },
      { name: "AWS", icon: SiAmazonaws, color: "#FF9900" },
      { name: "AWS CDK" },
      { name: "Kinesis" },
      { name: "Azure", icon: SiMicrosoftazure, color: "#0078D4" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
    ],
  },
  {
    title: "Other",
    skills: [
      { name: "Counter-Strike Pro (not really)", icon: SiCounterstrike },
    ],
  },
];

export const skills = (): JSX.Element => {
  return (
    <div className="max-w-4xl py-2">
      {groups.map((group) => (
        <div key={group.title} className="mb-2 sm:flex">
          <p className="w-44 flex-shrink-0 font-bold text-amber-500 dark:text-blue-500">
            {group.title}
          </p>
          <div className="flex flex-wrap gap-x-5">
            {group.skills.map(({ name, icon: Icon, color }) => (
              <div key={name} className="flex items-center space-x-1.5">
                {Icon && <Icon style={color ? { color } : {}} />}
                <p>{name}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
