const jobs = [
  {
    role: "Middle Web Developer",
    company: "Resser",
    dates: "Sep 2022 - Present",
    points: [
      "Led development of a large-scale CRM/ERP platform with React and TypeScript.",
      "Delivered full-stack features for the company's main GPS tracking system, with real-time data on ASP.NET Core, C# and SQL Server.",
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
