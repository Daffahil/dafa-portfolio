export default function Hero() {
  return (
    <section
      id="home"
      className="section-reveal flex min-h-screen items-center justify-center px-6 pt-20"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-black/50">
          Hello, I&apos;m Dafa
        </p>

        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
          Muhammad Dafa
          <br />
          Hilmansyah
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/60 md:text-xl">
          Informatics Graduate specializing in Data Science, with an interest in
          software development, machine learning, and practical data-driven
          solutions.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#projects"
            className="rounded-full bg-black px-7 py-3 text-sm font-medium !text-white transition-transform duration-300 hover:scale-105 hover:bg-black/90"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-black px-7 py-3 text-sm font-medium !text-black transition-all duration-300 hover:bg-black hover:!text-white"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-black/50">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Available for opportunities
        </div>
      </div>
    </section>
  );
}
