import * as commands from "@/components/commands";
import { projects } from "@/data/projects";

export const handleTabCompletion = (
  command: string,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
) => {
  const [name, ...rest] = command.split(" ");

  if (name.toLowerCase() === "projects" && rest.length) {
    const query = rest.join("").toLowerCase();
    const matches = projects.filter(({ slug }) => slug.startsWith(query));

    if (matches.length === 1) {
      setCommand(`projects ${matches[0].slug}`);
    }
    return;
  }

  const c = Object.keys(commands).filter((entry) => entry.startsWith(command));

  if (c.length === 1) {
    setCommand(c[0]);
  }
};
