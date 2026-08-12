const skillGroups = [
  {
    title: "Data Science & Machine Learning",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "KNN",
      "Naive Bayes",
      "SHAP",
    ],
  },
  {
    title: "Data Analysis",
    skills: [
      "Data Cleaning",
      "Data Preprocessing",
      "Exploratory Data Analysis",
      "Model Evaluation",
      "Data Visualization",
      "Power BI",
    ],
  },
  {
    title: "Software Development",
    skills: ["PHP", "Laravel", "Python", "Streamlit", "Backend Development"],
  },
  {
    title: "Tools & Workflow",
    skills: [
      "Git",
      "GitHub",
      "Jupyter Notebook",
      "Google Colab",
      "Visual Studio Code",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-reveal border-t border-black/10 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
            Skills
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Tools I work with.
          </h2>

          <p className="mt-6 text-base leading-8 text-black/60 md:text-lg">
            Teknologi dan tools yang saya gunakan dalam data science, machine
            learning, data analysis, dan software development.
          </p>
        </div>

        {/* Skill Groups */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl border border-black/10 p-7 md:p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight">
                {group.title}
              </h3>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-black/10 px-3 py-1.5 text-sm text-black/60 transition-colors hover:border-black/20 hover:text-black"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
