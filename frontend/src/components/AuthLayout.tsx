import type { ReactNode } from 'react'

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <main className="relative min-h-screen bg-[radial-gradient(circle_at_top,_#fdfcf8_0%,_#f2f4ef_45%,_#e7ece7_100%)]">
      <div className="pointer-events-none absolute left-10 top-16 h-40 w-40 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="pointer-events-none absolute right-16 top-32 h-48 w-48 rounded-full bg-amber-200/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-slate-200/60 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-12 lg:flex-row lg:gap-14">
        <section className="w-full max-w-md text-left lg:max-w-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
            Meridian Estates
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-slate-950">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{subtitle}</p>
          <div className="mt-8 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-card">
            <div className="text-sm font-semibold text-slate-900">Portfolio Intelligence</div>
            <p className="mt-2 text-sm text-slate-600">
              Track listings, client pipelines, and approvals in one secured workspace tailored for
              real estate teams.
            </p>
          </div>
        </section>

        <section className="mt-10 w-full max-w-lg rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-card backdrop-blur lg:mt-0">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-slate-900">Welcome back</h2>
            <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          </div>
          {children}
          {footer ? <div className="mt-6 text-center text-sm text-slate-500">{footer}</div> : null}
        </section>
      </div>
    </main>
  )
}

export default AuthLayout
