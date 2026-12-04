
import MovieChart from './components/MovieChart';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        <header className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900">
            Movie Dashboard
          </h1>
          <p className="mt-2 text-zinc-600">
            Worldwide Movie Sales by Year
          </p>
        </header>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-zinc-800">
            Movie Sales Statistics
          </h2>

          <MovieChart />
        </section>

        <footer className="mt-6 text-center text-sm text-zinc-500">
          Movie Dashboard | Data from PostgreSQL
        </footer>

      </div>
    </main>
  );
}
