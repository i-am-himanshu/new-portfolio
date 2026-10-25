import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="grid gap-8 md:grid-cols-2 md:items-center md:gap-14"
    >
      <div className="relative order-1 mx-auto aspect-[4/5] w-full max-w-md overflow-hidden md:order-2 md:max-w-none">
        <Image
          src="/images/portrait.jpeg"
          alt="Portrait of Himanshu Anand seated by the sea"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="order-2 md:order-1">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Full Stack Developer
        </p>

        <h1
          id="hero-heading"
          className="max-w-xl text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
        >
          I build software systems that make a real-world impact.
        </h1>

        <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
          I’m a full-stack developer with 3 years of experience, building
          reliable products from idea to deployment.
        </p>

        <a
          href="#work"
          className="mt-8 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-medium transition-opacity hover:opacity-70"
        >
          View my work <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
