import config from "../../config.json";

export const about = (): JSX.Element => {
  return (
    <div className="max-w-3xl">
      <p>
        Hi, my name is{" "}
        <span className="text-orange-500 dark:text-cyan-500">
          {config.name}
        </span>
        .
      </p>
      <p>
        {
          "I'm a tech lead and full stack developer from Guadalajara, Mexico. I build web apps, mobile apps and browser games, mostly with TypeScript, React and Next.js, and I use AI agents every day to ship them faster."
        }
      </p>
      <p className="mb-4">
        {" If you want to see a full list of my skills type: 'skills'."}
      </p>
      <p>More about me:</p>
      <p>{"'projects' - what I've been building."}</p>
      <p>{"'ai' - how I work with AI."}</p>
      <p>{"'experience' - where I've worked."}</p>
      <p>{"'resume' - my latest resume."}</p>
      <p>{"'summary' - a short summary."}</p>
    </div>
  );
};
