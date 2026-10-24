import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Resume", href: "/resume.pdf" },
  { label: "Blog", href: "/blog" },
];

function NavLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <ul className={mobile ? "flex flex-col gap-5" : "flex items-center gap-8"}>
      {navItems.map((item) => (
        <li key={item.label}>
          <Link
            className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href={item.href}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  return (
    <header className="flex w-full items-center justify-between border-b border-border bg-background px-6 py-5 md:px-10">
      <Link className="font-serif text-lg text-foreground" href="/">
        Himanshu Anand
      </Link>

      <details className="relative md:hidden">
        <summary
          aria-label="Toggle navigation menu"
          className="flex list-none cursor-pointer items-center justify-center rounded p-2 text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          </svg>
        </summary>

        <nav
          aria-label="Mobile"
          className="absolute right-0 top-full z-20 mt-3 w-52 rounded border border-border bg-background p-5 shadow-lg"
        >
          <NavLinks mobile />
        </nav>
      </details>

      <nav aria-label="Main" className="hidden md:block">
        <NavLinks />
      </nav>
    </header>
  );
}
