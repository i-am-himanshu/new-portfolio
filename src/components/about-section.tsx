export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-8 border-t border-border py-16 sm:py-20"
    >
      <div className="grid gap-6 md:grid-cols-3 md:gap-12">
        <header>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl"
          >
            A little about me
          </h2>
        </header>

        <p className="text-base leading-8 text-muted-foreground sm:text-lg md:col-span-2">
          I’m a full-stack developer at Oracle Financial Services, where I build
          software for banking workflows. I enjoy turning complex requirements
          into secure, dependable features. Outside work, I enjoy photography
          and music; both reward paying attention, and neither has asked me to
          write documentation yet.
        </p>
      </div>
    </section>
  );
}
