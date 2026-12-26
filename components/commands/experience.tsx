const jobs = [
  {
    role: "Middle Web Developer, now Tech Lead",
    company: "Resser",
    dates: "Sep 2022 - Present",
    points: [
      "Tech lead of the company's main GPS tracking platform, after delivering full-stack features for it with ASP.NET Core, C# and SQL Server.",
      "Worked on the main message processing that takes data from GPS trackers to the company's servers.",
      "Led development of a large-scale CRM/ERP platform with React and TypeScript.",
      "Developed and published iOS and Android apps with React Native, from prototype to live deployment.",
      "Created the internal React component library from scratch.",
      "Integrating AI workflows into my day-to-day work, similar to the ones I use in my own projects.",
    ],
  },
  {
    role: "Web Developer",
    company: "Freelance",
    dates: "Jan 2020 - Present",
    points: [
      "Built custom CRMs around each client's way of working.",
      "Designed and launched landing pages for clients, focused on performance and SEO.",
      "Design, build and run my own products. Type 'projects' to see them.",
    ],
  },
];

export const experience = (): JSX.Element => {
  return (
    <div className="max-w-3xl py-2">
      {jobs.map(({ role, company, dates, points }) => (
        <div key={company} className="mb-3">
          <p>
            <span className="font-bold text-orange-500 dark:text-cyan-500">
              {role}
            </span>{" "}
            | {company}
          </p>
          <p className="text-stone-500">{dates}</p>
          {points.map((point) => (
            <p key={point} className="flex">
              <span className="mr-2 text-stone-500">-</span>
              <span>{point}</span>
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};
