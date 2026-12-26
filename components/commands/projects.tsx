import { projects as list, type Project } from "@/data/projects";

const accent = "text-orange-500 dark:text-cyan-500";

const ProjectLink = ({ url }: { url: string }) => (
  <a
    className="text-blue-600 underline dark:text-blue-400"
    href={url}
    target="_blank"
    rel="noreferrer"
  >
    {url.replace(/^https:\/\/(www\.)?/, "")}
  </a>
);

const Details = ({ project }: { project: Project }) => (
  <div className="max-w-3xl py-2">
    <p>
      <span className={`font-bold ${accent}`}>{project.name}</span>{" "}
      <span className="text-stone-500">[{project.status}]</span>
    </p>
    <p className="mb-2">{project.tagline}</p>
    {project.details.map((line) => (
      <p key={line} className="flex">
        <span className="mr-2 text-stone-500">-</span>
        <span>{line}</span>
      </p>
    ))}
    <p className="mt-2 text-stone-500">{project.stack.join(" · ")}</p>
    {project.url && <ProjectLink url={project.url} />}
  </div>
);

export const projects = (args: string[]): JSX.Element | string => {
  const query = args.join("").toLowerCase();

  if (query) {
    const project = list.find(({ slug }) => slug === query);
    return project ? (
      <Details project={project} />
    ) : (
      `projects: ${args.join(
        " ",
      )}: no such project. Type 'projects' to see them all.`
    );
  }

  return (
    <div className="max-w-4xl py-2">
      {list.map((project) => (
        <div key={project.slug} className="mb-3 sm:flex">
          <p className={`w-44 flex-shrink-0 font-bold ${accent}`}>
            {project.slug}
          </p>
          <div>
            <p>
              {project.tagline}{" "}
              <span className="text-stone-500">[{project.status}]</span>
            </p>
            {project.url && <ProjectLink url={project.url} />}
          </div>
        </div>
      ))}
      <p>{"Type 'projects <name>' for more, like 'projects cuenton'."}</p>
    </div>
  );
};
