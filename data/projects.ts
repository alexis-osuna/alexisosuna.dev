export interface Project {
  /** What you type after `projects` to open it. */
  slug: string;
  name: string;
  status: "live" | "in production" | "demo" | "in development";
  tagline: string;
  details: string[];
  stack: string[];
  url?: string;
}

export const projects: Project[] = [
  {
    slug: "cuenton",
    name: "Cuentón",
    status: "demo",
    tagline: "Scan, split and pay the restaurant bill from your phone.",
    details: [
      "Diners scan the QR on their table, split the bill by dish, evenly or by amount, and pay. Everyone at the table sees it update live.",
      "Restaurants get a staff panel, a menu editor and payouts to their own Stripe account.",
      "Open to try with test cards.",
    ],
    stack: ["Next.js", "Convex", "Stripe Connect", "Resend", "Vercel"],
    url: "https://cuenton.app",
  },
  {
    slug: "inmobi",
    name: "Inmobi",
    status: "in production",
    tagline: "Sales platform for real estate developers.",
    details: [
      "Unit inventory, price lists and quotations with PDFs, with roles and permissions for each sales team.",
      "Every developer gets their own database, so no client shares data with another.",
      "Built for a client who uses it in production, so there is no public link.",
    ],
    stack: ["Next.js", "Convex", "Convex Auth", "Tailwind", "shadcn/ui"],
  },
  {
    slug: "dataplatform",
    name: "Real-time data platform",
    status: "in development",
    tagline:
      "Multi-tenant platform that ingests, stores and streams live data.",
    details: [
      "Go services take in events and only confirm them once they are safely stored, so failed ones are retried and history can be replayed.",
      "Live updates reach a React dashboard over WebSockets, with roles and permissions for each organization.",
      "All of the infrastructure is defined in code.",
    ],
    stack: [
      "Go",
      "AWS CDK",
      "Kinesis",
      "PostgreSQL",
      "Valkey",
      "Cognito",
      "React",
    ],
  },
  {
    slug: "xrooms",
    name: "Xrooms",
    status: "live",
    tagline: "Pixel-art hangout rooms you can play inside an X post.",
    details: [
      "Decorate a room, post the link, and whoever opens it walks into the same isometric room to chat and hang out.",
      "Real-time multiplayer with server-side movement, share cards drawn on the server and Sign in with X.",
    ],
    stack: [
      "TypeScript",
      "Canvas",
      "WebSockets",
      "PostgreSQL",
      "Stripe",
      "Railway",
    ],
    url: "https://xrooms.fun",
  },
  {
    slug: "hellhotel",
    name: "Hell Hotel",
    status: "live",
    tagline: "One-hit-kill roguelike in the browser. Try to reach floor 666.",
    details: [
      "Procedurally generated floors drawn on canvas, with no game engine.",
      "Accounts, cloud saves, a leaderboard and a cosmetics store.",
    ],
    stack: [
      "TypeScript",
      "Canvas",
      "Vite",
      "Node.js",
      "PostgreSQL",
      "Stripe",
      "Railway",
    ],
    url: "https://hellhotel.fun",
  },
  {
    slug: "dontgetlost",
    name: "Don't Get Lost",
    status: "in development",
    tagline: "Eight-player survival-horror shooter in a hedge maze.",
    details: [
      "PS1-style 3D in the browser. The mist closes in and only the last survivor keeps their loot.",
      "The match server decides everything, and shares its rules code with the client.",
      "First-person weapon sprites generated with Higgsfield.",
    ],
    stack: [
      "TypeScript",
      "Three.js",
      "WebSockets",
      "Node.js",
      "PostgreSQL",
      "Railway",
    ],
  },
  {
    slug: "landingfactory",
    name: "Landing Factory",
    status: "in development",
    tagline: "An AI agent that designs and publishes a website a day.",
    details: [
      "Claude studies a local business's photos, designs a one-page site for it, looks at screenshots of its own work and fixes what is wrong.",
      "Automated checks on desktop and phone hold back any page with faults. Pages come down after 7 days.",
    ],
    stack: ["Claude", "Node.js", "Playwright", "Google Places", "Vercel"],
  },
  {
    slug: "lotero",
    name: "Lotero",
    status: "live",
    tagline: "Management system for used-car dealerships.",
    details: [
      "Inventory, sales with installments, a public catalog and a client portal, in English and Spanish.",
    ],
    stack: ["Next.js", "Convex", "Stripe", "Resend", "next-intl"],
    url: "https://lotero.vercel.app",
  },
  {
    slug: "minutemoney",
    name: "Minute Money",
    status: "in development",
    tagline: "A raffle that draws a winner every 60 seconds.",
    details: [
      "Wallet sign-in, with USDC deposits checked against the Solana blockchain on the server.",
    ],
    stack: ["Next.js", "Convex", "Solana", "Vercel"],
  },
  {
    slug: "likely",
    name: "Likely",
    status: "in development",
    tagline: "Social app that brings people together by interests.",
    details: ["Phone app for iOS and Android, not released yet."],
    stack: ["React Native", "Expo", "Convex"],
  },
  {
    slug: "landings",
    name: "Landing pages",
    status: "live",
    tagline: "Custom sites for clients.",
    details: [
      "The latest is Lotto 903, a boutique residential development in Guadalajara.",
    ],
    stack: ["Next.js", "Tailwind", "Vercel"],
    url: "https://www.lotto903.com",
  },
];
