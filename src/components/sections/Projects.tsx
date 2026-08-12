const projects = [
  {
    number: "01",
    title: "Heart Disease Prediction",
    category: "Machine Learning · Data Science",
    description:
      "Sistem prediksi penyakit jantung menggunakan beberapa algoritma machine learning dengan pendekatan evaluasi model dan Explainable AI.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "KNN",
      "Naive Bayes",
      "SHAP",
      "Streamlit",
    ],
    featured: true,
  },
  {
    number: "02",
    title: "Snake Image Classification",
    category: "Deep Learning · Computer Vision",
    description:
      "Project klasifikasi gambar ular menggunakan pendekatan Convolutional Neural Network untuk melakukan prediksi berdasarkan citra.",
    technologies: ["Python", "CNN", "Deep Learning", "Computer Vision"],
    featured: true,
  },
  {
    number: "03",
    title: "Stock Prediction",
    category: "Machine Learning · Regression",
    description:
      "Project prediksi menggunakan model regresi linear untuk mengeksplorasi hubungan data historis dan menghasilkan nilai prediksi.",
    technologies: ["Python", "Pandas", "Linear Regression", "Data Analysis"],
    featured: false,
  },
  {
    number: "04",
    title: "Company Profile",
    category: "Web Development · Backend",
    description:
      "Pengembangan website company profile selama pengalaman magang sebagai Backend Developer menggunakan PHP dan Laravel 11.",
    technologies: ["PHP", "Laravel 11", "Backend Development"],
    featured: false,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-reveal flex min-h-screen items-center justify-center px-6 pt-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-black/40">
            Projects
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Selected work.
          </h2>

          <p className="mt-6 text-base leading-8 text-black/60 md:text-lg">
            Beberapa project yang merepresentasikan pengalaman saya dalam data
            science, machine learning, deep learning, dan software development.
          </p>
        </div>

        {/* Project List */}
        <div className="space-y-6">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`group rounded-3xl border border-black/10 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-black/20 md:p-10 ${
                project.featured ? "md:p-12" : ""
              }`}
            >
              <div className="grid gap-8 md:grid-cols-[80px_1fr_auto] md:items-start">
                {/* Number */}
                <div>
                  <span className="text-sm font-medium text-black/30">
                    {project.number}
                  </span>
                </div>

                {/* Project Information */}
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.15em] text-black/40">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-5 max-w-2xl text-base leading-7 text-black/60">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-black/60 transition-colors group-hover:border-black/20"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <div className="md:pt-2">
                  <a
                    href={
                      project.number === "01"
                        ? "#heart-disease-case-study"
                        : "#"
                    }
                    className="inline-flex items-center gap-2 text-sm font-medium transition-transform duration-300 group-hover:translate-x-1"
                  >
                    Explore
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
