type Project = {
  name: string;
  category: string;
  description: string;
  technologies: string[];
};

const projects: Project[] = [
  {
    name: "Oblivion",
    category: "Android · Secure entry",
    description:
      "Built and shipped an Android app for secure entry, implementing Firebase OTP authentication and identity mapping. Adopted by 300+ students.",
    technologies: ["Kotlin", "Firebase"],
  },
  {
    name: "SpringAuth",
    category: "Backend · Security",
    description:
      "Built a reusable authentication and role-based authorization system designed to make access control easier to integrate across my projects.",
    technologies: ["Java", "Spring Boot", "Spring Security", "PostgreSQL"],
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-8 py-16"
    >
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Built independently
        </p>
        <h2
          id="projects-heading"
          className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Personal projects
        </h2>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <p className="text-sm font-medium text-muted-foreground">
              {project.category}
            </p>

            <h3 className="mt-3 text-2xl font-semibold">{project.name}</h3>

            <p className="mt-4 leading-7 text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-auto pt-6">
              <h4 className="text-sm font-semibold">Technologies</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-border bg-background px-3 py-1 text-sm"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
