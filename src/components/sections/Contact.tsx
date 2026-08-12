const contactLinks = [
  {
    label: "Email",
    value: "muhammadaffa026@gmail.com",
    href: "mailto:muhammadaffa026@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/Daffahil",
    href: "https://github.com/Daffahil",
  },
  {
    label: "LinkedIn",
    value: "LinkedIn Profile",
    href: "https://www.linkedin.com/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-black/10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
            Contact
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Let&apos;s work together.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-black/60 md:text-lg">
            Terbuka untuk kesempatan kerja, magang, kolaborasi, dan project yang
            berkaitan dengan data science maupun software development.
          </p>
        </div>

        {/* Contact Links */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {contactLinks.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.label === "Email" ? undefined : "_blank"}
              rel={
                contact.label === "Email" ? undefined : "noopener noreferrer"
              }
              className="group rounded-3xl border border-black/10 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-black/20"
            >
              <p className="text-sm font-medium uppercase tracking-[0.15em] text-black/40">
                {contact.label}
              </p>

              <p className="mt-4 text-base font-medium group-hover:underline">
                {contact.value}
              </p>
            </a>
          ))}
        </div>

        {/* Main CTA */}
        <div className="mt-12">
          <a
            href="mailto:muhammadaffa026@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3 text-sm font-medium !text-white transition-all duration-300 hover:scale-105 hover:bg-black/90"
          >
            Get in touch
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
