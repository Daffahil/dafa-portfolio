export default function About() {
  return (
    <section
      id="about"
      className="section-reveal flex min-h-screen items-center justify-center px-6 pt-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 md:grid-cols-[1.1fr_0.9fr] md:items-start">
          {/* Introduction */}
          <div>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-black/40">
              About Me
            </p>

            <h2 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
              Exploring Data, Building Software, Solving Problems.
            </h2>

            <div className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-black/60 md:text-lg">
              <p>
                Saya adalah lulusan Informatika dengan fokus pada Data Science
                dan ketertarikan pada pengembangan software, machine learning,
                serta pengolahan data.
              </p>

              <p>
                Saya menikmati proses membangun sebuah solusi mulai dari
                memahami permasalahan, mengolah data, mengembangkan model,
                hingga mengimplementasikannya menjadi aplikasi yang dapat
                digunakan.
              </p>

              <p>
                Saya juga memiliki pengalaman dalam pengembangan web dan
                backend, sehingga saya terbiasa mempelajari teknologi baru dan
                mengerjakan project secara terstruktur.
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1">
            <div className="rounded-2xl border border-black/10 p-6 transition-all hover:-translate-y-1 hover:border-black/30">
              <span className="text-sm font-medium text-black/40">01</span>
              <h3 className="mt-4 text-xl font-semibold">
                Informatics Graduate
              </h3>
              <p className="mt-2 text-sm leading-6 text-black/50">
                Lulusan Informatika dengan dasar pemrograman dan pengembangan
                sistem.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 p-6 transition-all hover:-translate-y-1 hover:border-black/30">
              <span className="text-sm font-medium text-black/40">02</span>
              <h3 className="mt-4 text-xl font-semibold">Data Science</h3>
              <p className="mt-2 text-sm leading-6 text-black/50">
                Memiliki ketertarikan pada data analysis, machine learning, dan
                pengembangan model prediktif.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 p-6 transition-all hover:-translate-y-1 hover:border-black/30">
              <span className="text-sm font-medium text-black/40">03</span>
              <h3 className="mt-4 text-xl font-semibold">Machine Learning</h3>
              <p className="mt-2 text-sm leading-6 text-black/50">
                Berpengalaman mengembangkan project menggunakan machine learning
                dan deep learning.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 p-6 transition-all hover:-translate-y-1 hover:border-black/30">
              <span className="text-sm font-medium text-black/40">04</span>
              <h3 className="mt-4 text-xl font-semibold">Web Development</h3>
              <p className="mt-2 text-sm leading-6 text-black/50">
                Memiliki pengalaman backend development menggunakan PHP dan
                Laravel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
