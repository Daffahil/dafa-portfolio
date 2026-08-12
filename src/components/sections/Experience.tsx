export default function Experience() {
  return (
    <section
      id="experience"
      className="section-reveal flex min-h-screen items-center justify-center px-6 pt-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-black/40">
            Experience
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            My professional journey.
          </h2>

          <p className="mt-6 text-base leading-8 text-black/60 md:text-lg">
            Pengalaman yang membentuk kemampuan saya dalam software development,
            operasional, dan pemecahan masalah di lingkungan kerja.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-[7px] top-2 hidden h-full w-px bg-black/10 md:block" />

          <div className="space-y-12">
            {/* Experience 1 */}
            <article className="relative md:pl-12">
              <div className="absolute left-0 top-2 hidden h-4 w-4 rounded-full border-4 border-white bg-black md:block" />

              <div className="grid gap-6 md:grid-cols-[180px_1fr]">
                <div>
                  <p className="text-sm font-medium text-black/40">
                    Apr — Jun 2025
                  </p>

                  <p className="mt-1 text-xs text-black/40">
                    8 Apr 2025 — 8 Jun 2025
                  </p>
                </div>

                <div className="rounded-3xl border border-black/10 p-7 transition-all hover:-translate-y-1 hover:border-black/20">
                  <p className="text-sm font-medium text-black/40">
                    Internship
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    Backend Developer
                  </h3>

                  <p className="mt-2 font-medium text-black/60">
                    PT. Mitra Utama Varia
                  </p>

                  <p className="mt-5 leading-7 text-black/60">
                    Mengembangkan website company profile sebagai bagian dari
                    pengalaman magang di bidang backend development menggunakan
                    PHP dan Laravel 11.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      PHP
                    </span>

                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      Laravel 11
                    </span>

                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      Backend Development
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Experience 2 */}
            <article className="relative md:pl-12">
              <div className="absolute left-0 top-2 hidden h-4 w-4 rounded-full border-4 border-white bg-black md:block" />

              <div className="grid gap-6 md:grid-cols-[180px_1fr]">
                <div>
                  <p className="text-sm font-medium text-black/40">
                    Jul — Oct 2024
                  </p>

                  <p className="mt-1 text-xs text-black/40">
                    11 Jul 2024 — 1 Oct 2024
                  </p>
                </div>

                <div className="rounded-3xl border border-black/10 p-7 transition-all hover:-translate-y-1 hover:border-black/20">
                  <p className="text-sm font-medium text-black/40">
                    Work Experience
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    Karyawan Operasional Mesin
                  </h3>

                  <p className="mt-2 font-medium text-black/60">
                    PT. Citra Food Abadi
                  </p>

                  <p className="mt-5 leading-7 text-black/60">
                    Bertanggung jawab pada proses packing sekunder, termasuk
                    mengoperasikan mesin packing, menjaga kualitas hasil
                    packing, serta menangani kondisi ketika plastik habis atau
                    mesin mengalami kemacetan.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      Packing Sekunder
                    </span>

                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      Machine Operation
                    </span>

                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      Quality Control
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Experience 3 */}
            <article className="relative md:pl-12">
              <div className="absolute left-0 top-2 hidden h-4 w-4 rounded-full border-4 border-white bg-black md:block" />

              <div className="grid gap-6 md:grid-cols-[180px_1fr]">
                <div>
                  <p className="text-sm font-medium text-black/40">
                    Sep — Dec 2021
                  </p>

                  <p className="mt-1 text-xs text-black/40">
                    12 Sep 2021 — 4 Dec 2021
                  </p>
                </div>

                <div className="rounded-3xl border border-black/10 p-7 transition-all hover:-translate-y-1 hover:border-black/20">
                  <p className="text-sm font-medium text-black/40">
                    Praktik Kerja Lapangan
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    Backend Developer
                  </h3>

                  <p className="mt-2 font-medium text-black/60">
                    CV Mizar Sinergi Karya
                  </p>

                  <p className="mt-5 leading-7 text-black/60">
                    Menjalani praktik kerja lapangan dalam bidang backend
                    development dan memperoleh pengalaman langsung dalam
                    lingkungan kerja profesional.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      Backend Development
                    </span>

                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      Internship
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
