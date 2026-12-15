import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-wide text-amber-800 uppercase">
        Initial Setup Ready
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Welcome to PawRescue
      </h1>
      <p className="mt-3 max-w-2xl text-base text-slate-600">
        React, Vite, Tailwind CSS, and React Router are configured and running.
        Use the rescue module route to start building rescue workflows.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/rescue"
          className="inline-flex items-center rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-amber-600"
        >
          Open Rescue Module
        </Link>
      </div>
    </section>
  )
}
