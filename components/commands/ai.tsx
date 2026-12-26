const accent = "font-bold text-amber-500 dark:text-blue-500";

const sections = [
  {
    title: "How I build",
    text: "I work with Claude Code every day, running agents on several projects at once. I decide what to build and how, then review, test and merge their work through pull requests.",
  },
  {
    title: "In numbers",
    text: "Over 140 pull requests built with Claude and merged across 8 of my repositories in 2026.",
  },
  {
    title: "Connected tools",
    text: "Through MCP, agents work directly with Vercel, Railway, AWS and Stripe, from the first commit to checking what is deployed.",
  },
  {
    title: "AI inside the product",
    text: "Landing Factory uses Claude to design, check and publish a website a day. Type 'projects landingfactory'.",
  },
  {
    title: "Generated art",
    text: "Higgsfield for game sprites. Type 'projects dontgetlost'.",
  },
];

export const ai = (): JSX.Element => {
  return (
    <div className="max-w-3xl py-2">
      {sections.map(({ title, text }) => (
        <div key={title} className="mb-3">
          <p className={accent}>{title}</p>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
};
