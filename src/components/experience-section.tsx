type Role = {
  title: string;
  start: string;
  startLabel: string;
  end?: string;
  endLabel?: string;
  current: boolean;
  promotionLabel?: string;
  technologies: string[];
  highlights: string[];
};

const roles: Role[] = [
  {
    title: "Staff Consultant",
    start: "2026-10",
    startLabel: "Oct 2026",
    current: true,
    promotionLabel: "Promoted",
    technologies: [
      "Java / J2EE",
      "JDBC",
      "PL/SQL",
      "REST APIs",
      "JavaScript",
      "KnockoutJS",
      "React JS",
      "Spring Boot",
      "Microservices",
    ],
    highlights: [],
  },
  {
    title: "Associate Consultant",
    start: "2023-07",
    startLabel: "Jul 2023",
    end: "2026-09",
    endLabel: "Sep 2026",
    current: false,
    technologies: [
      "Java / J2EE",
      "JDBC",
      "PL/SQL",
      "REST APIs",
      "JavaScript",
      "KnockoutJS",
      "React JS",
      "Spring Boot",
      "Microservices",
    ],
    highlights: [
      "Designed and delivered Canara Bank’s Pass Sheet (PCFC) module, optimizing SQL queries and JSON responses for services serving 100K+ corporate accounts.",
      "Delivered a Loan Partial Payoff feature from technical design through deployment, integrating with core banking systems and recording zero production defects after launch.",
      "Built CTBC Wallet services with encrypted backend-to-core-system communication, multi-step transaction confirmation, and mobile-number verification.",
      "Developed a Cordova-based corporate mobile app for Karur Vysya Bank, translating Figma designs into reusable UI components.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="work"
      aria-labelledby="experience-heading"
      className="scroll-mt-8 py-16"
    >
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Career
        </p>
        <h2
          id="experience-heading"
          className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Experience
        </h2>
      </header>

      <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <header>
          <h3 className="text-xl font-semibold">
            Oracle Financial Services Software Limited
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Bengaluru, India · Hybrid
          </p>
        </header>

        <ol
          aria-label="Roles at Oracle"
          className="relative mt-6 space-y-10 border-l border-border pl-6"
        >
          {roles.map((role) => (
            <li key={role.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[30px] top-1.5 size-3 rounded-full bg-brand ring-4 ring-surface"
              />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h4 className="font-medium">
                    {role.title}

                    {role.current && (
                      <span className="ml-2 rounded-full bg-brand-soft px-2 py-1 text-xs">
                        Current
                      </span>
                    )}

                    {role.promotionLabel && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        {role.promotionLabel}
                      </span>
                    )}
                  </h4>
                </div>

                <p className="text-sm text-muted-foreground">
                  <time dateTime={role.start}>{role.startLabel}</time>
                  {" – "}
                  {role.current ? (
                    "Present"
                  ) : (
                    <time dateTime={role.end}>{role.endLabel}</time>
                  )}
                </p>
              </div>

              {role.technologies.length > 0 && (
                <div className="mt-5">
                  <h5 className="text-sm font-semibold">
                    Technologies &amp; tools
                  </h5>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {role.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-border bg-background px-3 py-1 text-sm"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {role.highlights.length > 0 && (
                <div className="mt-5">
                  <h5 className="text-sm font-semibold">Selected impact</h5>
                  <ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-6 text-muted-foreground sm:text-base">
                    {role.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* <div className="mt-8">
          <h4 className="text-sm font-semibold">Technologies &amp; tools</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-border bg-background px-3 py-1 text-sm"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div> */}

        {/* <div className="mt-8">
          <h4 className="text-sm font-semibold">Selected impact</h4>
          <ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-6 text-muted-foreground sm:text-base">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div> */}
      </article>
    </section>
  );
}
