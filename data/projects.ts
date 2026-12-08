const pick = (value: string | undefined, fallback: string) =>
  value && value.trim() !== "" ? value.trim() : fallback;

export type ProjectLink = { label: string; href: string; kind: "live" | "repo" | "figma" };

export const nexus = {
  title: "Nexus",
  kicker: "Inter-campus club platform for 1337 · project lead and designer · team of five",
  summary:
    "A club management platform for the four 1337 campuses. Students discover and follow clubs, presidents create clubs, schedule events, manage members and send announcements, and staff oversee everything from one place. It works on mobile and desktop.",
  problem:
    "Students didn't know which clubs existed on their own campus, clubs with the same interests on different campuses couldn't easily work together, and presidents had no clear view of which members were actually active.",
  contribution: [
    "Led the team of five WeDesign club members and managed development from idea to launch.",
    "Designed the interface and the product flows for students, club presidents and staff.",
    "Implemented the final features that completed the project.",
  ],
  problems: [
    {
      problem: "Low club visibility",
      solution: "Clubs are surfaced by campus with filters, featured highlights and real-time updates, so students can find them.",
    },
    {
      problem: "Inter-campus disconnect",
      solution: "Clubs from different campuses can connect and collaborate to organize events together.",
    },
    {
      problem: "Ghost memberships",
      solution: "Club pages show active members, and presidents can manage members, roles and approvals.",
    },
  ],
  audiences: [
    { title: "Students", body: "Discover clubs by campus and interests, follow them for updates, and engage even as a non-member." },
    { title: "Club presidents", body: "Manage members and roles, publish events, track engagement and coordinate with clubs on other campuses." },
    { title: "Staff", body: "Oversee clubs with centralized controls and handle approvals in one place." },
  ],
  team: [
    { name: "Hicham Fhad", role: "Lead and project manager" },
    { name: "Aalahyan A", role: "Full-stack: route architecture, authentication, club management" },
    { name: "Jawad El Yousfi", role: "Full-stack: database schema, email notifications, file upload" },
    { name: "Ahmed", role: "Frontend: event management and club creation UI" },
    { name: "Aymane Kahir", role: "Original idea and concept" },
  ],
  // TODO: add your real stack (only Next.js is confirmed from the live site).
  stack: [
    "Next.js",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "NextAuth",
    "Zod",
    "React Hook Form",
    "Tailwind CSS",
    "shadcn/ui",
    "Nodemailer",
  ],
  // TODO: add 2 to 4 real technical or design decisions, same shape as Waypoint's:
  // { title: "…", body: "…" }. The section is hidden while this array is empty.
  decisions: [
    {
      title: "Sign in with the 1337 account",
      body: "Authentication uses NextAuth with its built-in 42 provider, so students log in with the account they already have. There are no new passwords and no separate sign-up.",
    },
    {
      title: "Role-based access control",
      body: "Students, club members, club presidents and staff each see and do different things. Permissions are tied to roles, so managing members and approvals is limited to the people responsible for them.",
    },
    {
      title: "Server actions with validated input",
      body: "Mutations run as Next.js server actions in the App Router. Input is checked with Zod, and forms are built with React Hook Form, so bad data is caught before it reaches the database.",
    },
    {
      title: "Typed data layer",
      body: "Prisma on PostgreSQL, written in TypeScript, keeps the schema and the code that reads it in sync across a team of five.",
    },
  ] as { title: string; body: string }[],
  interesting:
    "Nexus was built by 1337 students for 1337 students, so the people using it were the same people building it. That kept the requirements concrete and the feedback fast.",
  links: [
    {
      label: "Live site",
      href: pick(process.env.NEXT_PUBLIC_NEXUS_LIVE_URL, "https://www.nexus-1337.app/"),
      kind: "live",
    },
  ] satisfies ProjectLink[],
};

export const waypoint = {
  title: "Waypoint",
  kicker: "ft_transcendence · team of five",
  summary:
    "A travel-oriented social platform: users discover trips, plan activities together, join travel communities, message each other and coordinate in real time.",
  problem:
    "Planning a trip with other people usually means a chat thread, a shared note and a spreadsheet that drift apart. Waypoint keeps the plan, the people, the invitations and the conversation in one place, with permissions so a trip has a clear owner.",
  contribution: [
    "Owned the Trips domain end to end: trips, members and roles, invitations, activities and visibility rules, on both the FastAPI backend and the React frontend.",
    "Owned the Alembic migration workflow for the whole database, so five people could change the schema without breaking each other.",
    "Built the trip page UI: members and pending invites, activity planning by day, and a settings modal with role-gated actions.",
  ],
  decisions: [
    {
      title: "Permissions as data, not scattered if-statements",
      body: "Each action (edit trip, remove member, change role) maps to the roles allowed to perform it, and every service function checks it through one helper. Adding a rule means changing one table.",
    },
    {
      title: "Atomic invitation handling",
      body: "Accepting or declining runs a single UPDATE guarded by status = 'pending' and checks the affected row count, so two quick clicks cannot accept an invite twice.",
    },
    {
      title: "Invariants enforced in the database",
      body: "A partial unique index guarantees exactly one creator per trip, and a composite primary key on trip members blocks duplicates, so correctness doesn't depend only on application code.",
    },
    {
      title: "Thin routers, services that do the work",
      body: "Routers stay a thin HTTP layer; services hold the business rules and raise plain errors that the router turns into responses. Every response uses the same envelope, which keeps the frontend simple.",
    },
  ],
  interesting:
    "Five people, several modules, one deployment. The hard part wasn't any single feature, it was keeping conventions, migrations and the Docker setup consistent while everyone shipped in parallel.",
  stack: [
    "FastAPI",
    "SQLModel",
    "PostgreSQL",
    "Alembic",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "WebSockets",
    "Redis",
    "JWT",
    "Docker",
    "Nginx",
  ],
  links: [
    {
      label: "Live demo",
      href: pick(process.env.NEXT_PUBLIC_WAYPOINT_LIVE_URL, "https://51.170.143.80:8080/"),
      kind: "live",
    },
    {
      label: "GitHub repository",
      href: pick(process.env.NEXT_PUBLIC_WAYPOINT_REPO_URL, "https://github.com/HichamLuffy/ft_transcendence"),
      kind: "repo",
    },
    {
      label: "View Figma design",
      href: pick(
        process.env.NEXT_PUBLIC_WAYPOINT_FIGMA_URL,
        "https://www.figma.com/design/yfbp7NSvGnNbq0l59cga6q/ft_trans?node-id=3103-45&p=f&t=OArPx3aCbCMBitKV-0",
      ),
      kind: "figma",
    },
  ] satisfies ProjectLink[],
  liveNote:
    "The demo runs on a bare IP address with a self-signed certificate, so your browser will show a warning. Choose to continue to view it.",
};

/** Architecture shown on the Waypoint card. Verify the descriptions match your final deployment. */
export const waypointArchitecture = [
  {
    id: "browser",
    name: "Browser",
    detail: "React + TypeScript single-page app. Talks to the API over HTTPS and holds a WebSocket for live updates.",
  },
  {
    id: "nginx",
    name: "Nginx",
    detail: "Terminates TLS and reverse-proxies traffic to the frontend and backend containers.",
  },
  {
    id: "frontend",
    name: "Frontend",
    detail: "React app served in its own container.",
  },
  {
    id: "api",
    name: "REST API",
    detail: "FastAPI + SQLModel. JWT auth in an httpOnly cookie, permission checks, Alembic migrations.",
  },
  {
    id: "live",
    name: "Live service",
    detail: "WebSocket connections for messaging and notifications, kept separate from the REST API.",
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    detail: "Source of truth for users, trips, members, invitations and activities.",
  },
  {
    id: "redis",
    name: "Redis",
    detail: "In-memory store used alongside the real-time features.",
  },
] as const;

export const coffee = {
  title: "Coffee Shop Landing Page",
  kicker: "UI/UX design · Figma",
  summary:
    "A landing page design for a coffee shop, taken from layout structure to a full responsive design in Figma. There is no deployed website for this one; the design file is the deliverable.",
  problem:
    "A café landing page has a few seconds to answer three questions: what is this place, what does it serve, and how do I get there. The design is organised around answering those in order.",
  focus: [
    {
      title: "Visual hierarchy",
      body: "One clear entry point per screen, with supporting content ranked below it so the eye knows where to go next.",
    },
    {
      title: "Layout composition",
      body: "A consistent grid and spacing rhythm, with sections that read as separate ideas without needing heavy dividers.",
    },
    {
      title: "Typography",
      body: "Type pairing and scale chosen to set the tone of the brand while keeping menu and contact text easy to read.",
    },
    {
      title: "Color choices",
      body: "A restrained palette that supports the product and keeps text contrast readable.",
    },
    {
      title: "User experience",
      body: "Primary actions are visible without scrolling and the path to visiting or ordering stays short.",
    },
    {
      title: "Responsive behavior",
      body: "The layout is reconsidered for smaller screens rather than shrunk, with stacked sections and touch-sized controls.",
    },
  ],
  stack: ["Figma", "UI Design", "UX Design", "Responsive Design"],
  links: [
    {
      label: "Open in Figma",
      href: pick(
        process.env.NEXT_PUBLIC_COFFEE_FIGMA_URL,
        "https://www.figma.com/design/SBFDrEYfqLABQSBThqUJu7/cafewebsite?node-id=0-1&p=f&t=doVNyaal1Iv6nIRF-0",
      ),
      kind: "figma",
    },
  ] satisfies ProjectLink[],
};

export const systemsWork = [
  {
    title: "webserv",
    tag: "C++98 · Sockets · I/O multiplexing",
    body: "A non-blocking HTTP server written from scratch. Serves many concurrent clients from a single event loop, with request parsing, routing, file serving and CGI execution.",
    size: "wide",
  },
  {
    title: "Rinne",
    tag: "Godot · GDScript",
    body: "A reincarnation-based game built for an inter-campus game jam. Designed the ghost-recording system and the state-machine architecture behind the gameplay loop.",
    badge: "1st place, inter-campus game jam in Rabat",
    size: "tall",
  },
  {
    title: "cub3D & so_long",
    tag: "C · MiniLibX · Raycasting",
    body: "A pseudo-3D raycasting engine built from scratch, and a 2D game with BFS/DFS map validation and pathfinding.",
    size: "normal",
  },
  {
    title: "Inception",
    tag: "Docker · Nginx · MariaDB · WordPress",
    body: "A multi-container setup (Nginx, WordPress with PHP-FPM, MariaDB) with TLS 1.3, reverse proxying and persistent storage across isolated services.",
    size: "normal",
  },
] as const;
