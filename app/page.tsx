export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f5f6f8] via-[#eef3f7] to-[#e8f5f3] px-10 pt-10">
      
      {/* HEADER */}
      <header className="flex h-24 items-center justify-between rounded-2xl bg-white px-12 shadow-sm">
       <div className="flex items-center gap-3 text-3xl font-bold text-[#120052]">
       <div className="flex items-center">
       <img src="/logo.png" alt="NIT" className="h-10 w-auto" />
</div>
      </div>

     <nav className="flex items-center gap-12 text-base font-semibold text-[#120052]">
    <a href="#">Accueil</a>
    <a href="#">Intégrateur Pennylane</a>
    <a href="#">Développement informatique</a>
    <a href="#">Cybersécurité</a>
    <a href="#">Contact</a>
  </nav>
</header>

      {/* HERO */}
      <section className="mx-6 mt-24 flex justify-center rounded-2xl">
        <div className="max-w-3xl">

          <h1 className="text-6xl font-bold leading-tight text-[#120052]">
            Votre ESN Lyon pour accélérer vos projets digitaux
          </h1>

          <p className="mt-8 text-xl leading-relaxed text-neutral-700">
            Nous vous accompagnons à différents niveaux de votre besoin :
            développement web, logiciel sur-mesure, application sur mesure, API
            informatique, graphisme, et expérience utilisateurs (UX/UI design)
            tout en respectant votre charte graphique.
          </p>

          <div className="mt-12 flex gap-6">
            <button className="rounded-xl bg-[#13A8D8] px-8 py-4 text-lg font-bold text-white shadow-md transition hover:scale-105 hover:shadow-lg hover:bg-[#0f8fbc]">
              Découvrir nos services
            </button>

            <button className="rounded-xl bg-[#8ADBCB] px-8 py-4 text-lg font-bold text-[#120052] shadow-md transition hover:scale-105 hover:shadow-lg hover:bg-[#6fcbb9]">
              Nous contacter
            </button>
          </div>

        </div>
      </section>

    </main>
  );
}
