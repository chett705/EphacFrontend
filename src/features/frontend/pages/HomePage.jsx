const quickLinks = [
  {
    title: 'Public website',
    description:
      'Build customer-facing landing pages, product sections, and marketing content here.',
  },
  {
    title: 'Shared components',
    description:
      'Keep reusable cards, buttons, and content blocks in a shared components folder.',
  },
  {
    title: 'Route expansion',
    description:
      'You can add more frontend routes later, such as /about, /services, or /contact.',
  },
]

export function HomePage({ onNavigate }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[2rem] border border-white/60 bg-white/75 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
          Frontend Area
        </p>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-slate-950">
          Your project is now organized with a separate frontend and admin
          structure.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Start building the public-facing experience here, while keeping admin
          tools isolated in their own layout and feature folder.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Open admin dashboard
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
          >
            Stay on frontend
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {quickLinks.map((item) => (
          <article
            key={item.title}
            className="rounded-[1.75rem] border border-white/60 bg-white/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur"
          >
            <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
