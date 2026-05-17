import { Link } from "react-router-dom";
import { Home, ArrowLeft, SearchX } from "lucide-react";

function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-blue-600 text-white shadow-2xl shadow-blue-200">
          <SearchX size={44} />
        </div>

        <h1 className="mt-8 text-8xl font-extrabold text-slate-950">404</h1>

        <h2 className="mt-4 text-4xl font-extrabold text-slate-950">
          Page Not Found
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-600">
          The page you are looking for does not exist or may have been moved.
          Please go back to the homepage.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-100 transition hover:bg-blue-700"
          >
            <Home size={19} />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:bg-slate-100"
          >
            <ArrowLeft size={19} />
            Go Back
          </button>
        </div>
      </div>
    </section>
  );
}

export default NotFound;