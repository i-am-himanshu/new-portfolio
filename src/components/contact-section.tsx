const contactLinks = [
  {
    label: "Email",
    href: "mailto:himanshu.anand.5300@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/connect-himanshu/",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/i-am-himanshu",
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-8 border-t border-border py-16 sm:py-20"
    >
      <div className="grid gap-6 md:grid-cols-3 md:gap-12">
        <header>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl"
          >
            Get in touch
          </h2>
        </header>

        <div className="md:col-span-2">
          <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Have a project, an opportunity, or just want to talk about software?
            Send me an email or connect with me online.
          </p>

          <ul className="mt-6 flex flex-wrap gap-3">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                  {link.external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-sm text-muted-foreground">
            <a
              href="mailto:himanshu.anand.5300@gmail.com"
              className="underline underline-offset-4 hover:text-foreground"
            >
              himanshu.anand.5300@gmail.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
