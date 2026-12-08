const pick = (value: string | undefined, fallback: string) =>
  value && value.trim() !== "" ? value.trim() : fallback;

export const leadership = {
  role: "Former President, WeDesign Club",
  org: "1337 Khouribga",
  // Add a period here once you decide how to show it, e.g. "2025 to 2026".
  period: "Past role",
  summary:
    "WeDesign is the design and creative club at 1337. As president I coordinated student teams across software, visual design and event planning, set the club's priorities and represented it in inter-campus collaborations.",
  tournament: {
    title: "UI/UX E-Sport Tournament",
    when: "Held during Ramadan",
    body: "The club organized a UI/UX E-Sport Tournament during Ramadan, with prizes for participants. It was an extracurricular initiative that put design skills into a competitive, community-facing format.",
    href: pick(
      process.env.NEXT_PUBLIC_TOURNAMENT_POST_URL,
      "https://www.instagram.com/p/DVeHmnqjPTu/?img_index=1",
    ),
  },
  skills: [
    {
      title: "Team coordination",
      body: "Working with members across software, design and event planning toward one event.",
    },
    {
      title: "Event organization",
      body: "Turning an idea into a real event with a format, prizes and a place on the calendar.",
    },
    {
      title: "Communication",
      body: "Presenting the event publicly and keeping participants, members and organizers aligned.",
    },
    {
      title: "Community building",
      body: "Giving design-minded students a reason to take part, whatever their level.",
    },
  ],
};
