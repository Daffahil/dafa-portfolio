export default function ProjectCaseStudy() {
  return (
    <section
      id="heart-disease-case-study"
      className="border-t border-black/10 px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-black/40">
            Featured Case Study
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Heart Disease Prediction
          </h2>

          <p className="mt-6 text-lg leading-8 text-black/60 md:text-xl">
            Machine learning project for predicting heart disease using clinical
            data, model evaluation, hyperparameter tuning, and Explainable AI.
          </p>
        </div>

        {/* Project Overview */}
        <div className="mt-20 grid gap-12 md:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
              Overview
            </p>

            <p className="mt-5 text-base leading-8 text-black/60 md:text-lg">
              Project ini dikembangkan sebagai penerapan machine learning untuk
              melakukan klasifikasi berdasarkan karakteristik klinis pasien.
              Proses pengembangan mencakup data preprocessing, pembangunan
              model, hyperparameter tuning, evaluasi performa, serta
              interpretasi model menggunakan Explainable AI.
            </p>
          </div>

          <div className="rounded-3xl border border-black/10 p-7">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
              Project Info
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wider text-black/40">
                  Category
                </p>
                <p className="mt-1 font-medium">
                  Machine Learning / Data Science
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-black/40">
                  Dataset
                </p>
                <p className="mt-1 font-medium">Heart Disease Dataset</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-black/40">
                  Features
                </p>
                <p className="mt-1 font-medium">13 Input Features</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-black/40">
                  Initial Records
                </p>
                <p className="mt-1 font-medium">303 Records</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-black/40">
                  Modeling Records
                </p>
                <p className="mt-1 font-medium">297 Records</p>
              </div>
            </div>
          </div>
        </div>

        {/* Problem */}
        <div className="mt-24 max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
            The Problem
          </p>

          <h3 className="mt-4 text-3xl font-semibold tracking-tight">
            Predicting heart disease from clinical characteristics.
          </h3>

          <p className="mt-6 text-base leading-8 text-black/60 md:text-lg">
            Project ini berfokus pada bagaimana data karakteristik pasien dapat
            digunakan sebagai input untuk membangun model klasifikasi penyakit
            jantung. Tantangan utama dalam project adalah mempersiapkan data,
            membandingkan beberapa algoritma, menentukan model yang sesuai,
            serta memahami faktor yang memengaruhi hasil prediksi.
          </p>
        </div>

        {/* Approach */}
        <div className="mt-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
            Approach
          </p>

          <h3 className="mt-4 text-3xl font-semibold tracking-tight">
            From raw data to explainable predictions.
          </h3>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-black/10 p-7">
              <span className="text-sm text-black/30">01</span>
              <h4 className="mt-4 text-xl font-semibold">Data Preprocessing</h4>
              <p className="mt-3 text-sm leading-6 text-black/60">
                Melakukan pemeriksaan data, preprocessing, scaling, serta
                pembagian data training dan testing.
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 p-7">
              <span className="text-sm text-black/30">02</span>
              <h4 className="mt-4 text-xl font-semibold">Model Building</h4>
              <p className="mt-3 text-sm leading-6 text-black/60">
                Membangun dan membandingkan beberapa model machine learning
                untuk klasifikasi.
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 p-7">
              <span className="text-sm text-black/30">03</span>
              <h4 className="mt-4 text-xl font-semibold">
                Hyperparameter Tuning
              </h4>
              <p className="mt-3 text-sm leading-6 text-black/60">
                Menggunakan GridSearchCV untuk mencari konfigurasi model yang
                lebih sesuai berdasarkan evaluasi cross-validation.
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 p-7">
              <span className="text-sm text-black/30">04</span>
              <h4 className="mt-4 text-xl font-semibold">Model Evaluation</h4>
              <p className="mt-3 text-sm leading-6 text-black/60">
                Mengevaluasi model menggunakan accuracy, precision, recall,
                F1-score, cross-validation, dan metrik evaluasi lainnya.
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 p-7">
              <span className="text-sm text-black/30">05</span>
              <h4 className="mt-4 text-xl font-semibold">Explainable AI</h4>
              <p className="mt-3 text-sm leading-6 text-black/60">
                Menggunakan SHAP untuk membantu memahami pengaruh fitur terhadap
                hasil prediksi model.
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 p-7">
              <span className="text-sm text-black/30">06</span>
              <h4 className="mt-4 text-xl font-semibold">Deployment</h4>
              <p className="mt-3 text-sm leading-6 text-black/60">
                Model diintegrasikan ke dalam aplikasi Streamlit untuk
                menyediakan antarmuka prediksi.
              </p>
            </div>
          </div>
        </div>

        {/* Models */}
        <div className="mt-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
            Models
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {[
              "Gaussian Naive Bayes",
              "K-Nearest Neighbors",
              "Random Forest",
            ].map((model) => (
              <span
                key={model}
                className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-black/60"
              >
                {model}
              </span>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="mt-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
            Results
          </p>

          <h3 className="mt-4 text-3xl font-semibold tracking-tight">
            Model evaluation and explainability.
          </h3>

          <p className="mt-6 max-w-3xl text-base leading-8 text-black/60 md:text-lg">
            Hasil evaluasi digunakan untuk membandingkan performa model sebelum
            dan sesudah tuning. Analisis SHAP kemudian digunakan untuk melihat
            kontribusi fitur terhadap prediksi model.
          </p>

          {/* Result Cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Accuracy */}
            <div className="rounded-3xl border border-black/10 p-7">
              <p className="text-sm text-black/40">Accuracy</p>
              <p className="mt-3 text-3xl font-semibold">90.00%</p>
              <p className="mt-2 text-xs text-black/40">Final model result</p>
            </div>

            {/* Precision */}
            <div className="rounded-3xl border border-black/10 p-7">
              <p className="text-sm text-black/40">Precision</p>
              <p className="mt-3 text-3xl font-semibold">92.31%</p>
              <p className="mt-2 text-xs text-black/40">Final model result</p>
            </div>

            {/* Recall */}
            <div className="rounded-3xl border border-black/10 p-7">
              <p className="text-sm text-black/40">Recall</p>
              <p className="mt-3 text-3xl font-semibold">85.71%</p>
              <p className="mt-2 text-xs text-black/40">Final model result</p>
            </div>

            {/* F1 Score */}
            <div className="rounded-3xl border border-black/10 p-7">
              <p className="text-sm text-black/40">F1-Score</p>
              <p className="mt-3 text-3xl font-semibold">88.89%</p>
              <p className="mt-2 text-xs text-black/40">Final model result</p>
            </div>
            {/* ROC-AUC */}
            <div className="mt-4 rounded-3xl border border-black/10 p-7">
              <p className="text-sm text-black/40">ROC-AUC</p>
              <p className="mt-3 text-3xl font-semibold">0.9431</p>
              <p className="mt-2 text-sm text-black/40">
                Final model evaluation
              </p>
            </div>
          </div>
        </div>

        {/* Visual Evidence */}
        <section className="mt-24">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.15em] text-black/40">
              Visual Evidence
            </p>

            <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Model evaluation and explainability.
            </h3>

            <p className="mt-5 max-w-2xl text-base leading-8 text-black/60">
              Visualisasi berikut digunakan untuk melihat performa model serta
              memahami kontribusi fitur terhadap hasil prediksi.
            </p>
          </div>

          {/* Confusion Matrix */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-black/10">
            <div className="border-b border-black/10 p-6 md:p-8">
              <p className="text-lg font-semibold">Confusion Matrix</p>

              <p className="mt-2 text-sm leading-6 text-black/50">
                Confusion matrix dari model Naive Bayes setelah proses tuning.
              </p>
            </div>

            <div className="flex justify-center bg-white p-6 md:p-10">
              <img
                src="/images/01-confusion-matrix.png"
                alt="Confusion Matrix - Heart Disease Prediction"
                className="h-auto max-w-full"
              />
            </div>
          </div>

          {/* SHAP Summary Plot */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-black/10">
            <div className="border-b border-black/10 p-6 md:p-8">
              <p className="text-lg font-semibold">SHAP Summary Plot</p>

              <p className="mt-2 text-sm leading-6 text-black/50">
                Visualisasi kontribusi fitur terhadap prediksi model secara
                keseluruhan.
              </p>
            </div>

            <div className="flex justify-center bg-white p-6 md:p-10">
              <img
                src="/images/02-shap-summary-plot.png"
                alt="SHAP Summary Plot - Heart Disease Prediction"
                className="h-auto max-w-full"
              />
            </div>
          </div>

          {/* SHAP Waterfall Plot */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-black/10">
            <div className="border-b border-black/10 p-6 md:p-8">
              <p className="text-lg font-semibold">SHAP Waterfall Plot</p>

              <p className="mt-2 text-sm leading-6 text-black/50">
                Penjelasan kontribusi setiap fitur terhadap satu hasil prediksi
                model.
              </p>
            </div>

            <div className="flex justify-center bg-white p-6 md:p-10">
              <img
                src="/images/03-shap-waterfall-plot.png"
                alt="SHAP Waterfall Plot - Heart Disease Prediction"
                className="h-auto max-w-full"
              />
            </div>
          </div>
        </section>

        {/* Model Learning */}
        <section className="mt-24">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.15em] text-black/40">
              Model Learning
            </p>

            <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Model performance across training sizes.
            </h3>

            <p className="mt-5 max-w-2xl text-base leading-8 text-black/60">
              Learning curve digunakan untuk melihat perubahan performa F1-score
              pada data training dan validation seiring bertambahnya ukuran data
              training.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-black/10">
            <div className="border-b border-black/10 p-6 md:p-8">
              <p className="text-lg font-semibold">
                Learning Curve — Naive Bayes After Tuning
              </p>

              <p className="mt-2 text-sm leading-6 text-black/50">
                Perbandingan performa training dan validation berdasarkan
                F1-score.
              </p>
            </div>

            <div className="flex justify-center bg-white p-6 md:p-10">
              <img
                src="/images/04-learning-curve.png"
                alt="Learning Curve - Naive Bayes After Tuning"
                className="h-auto max-w-full"
              />
            </div>
          </div>
        </section>

        {/* Deployment */}
        <section className="mt-24">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.15em] text-black/40">
              Deployment
            </p>

            <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              From model to interactive application.
            </h3>

            <p className="mt-5 max-w-2xl text-base leading-8 text-black/60">
              Model machine learning kemudian diimplementasikan ke dalam
              aplikasi interaktif menggunakan Streamlit untuk melakukan prediksi
              berdasarkan karakteristik pasien.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-black/10">
            <div className="border-b border-black/10 p-6 md:p-8">
              <p className="text-lg font-semibold">Streamlit Application</p>

              <p className="mt-2 text-sm leading-6 text-black/50">
                Tampilan aplikasi prediksi risiko penyakit jantung yang telah
                diimplementasikan menggunakan model machine learning.
              </p>
            </div>

            <div className="flex justify-center bg-white p-6 md:p-10">
              <img
                src="/images/05-streamlit-app.png"
                alt="Streamlit Application - Heart Disease Prediction"
                className="h-auto max-w-full"
              />
            </div>
          </div>
        </section>
        {/* Technologies */}
        <div className="mt-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">
            Technologies
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {[
              "Python",
              "Pandas",
              "NumPy",
              "Scikit-learn",
              "Random Forest",
              "KNN",
              "Naive Bayes",
              "SHAP",
              "Streamlit",
            ].map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-black/60"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 border-t border-black/10 pt-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">Heart Disease Prediction</p>

              <p className="mt-1 text-sm text-black/40">
                Machine Learning · Data Science · Explainable AI
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full border border-black px-5 py-2.5 text-sm font-medium transition-colors hover:bg-black hover:text-white"
              >
                Back to Projects
              </a>

              <a
                href="https://github.com/Daffahil/heart-disease-prediction"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3 text-sm font-medium !text-white transition-all duration-300 hover:scale-105 hover:bg-black/90"
              >
                GitHub →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
