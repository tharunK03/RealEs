import { useAuth } from '../../hooks/useAuth'

function UserDashboard() {
  const { role, logout } = useAuth()

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold">User Dashboard</h1>
          <button
            onClick={logout}
            className="rounded-full border border-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/60"
          >
            Sign out
          </button>
        </div>
        <p className="text-sm text-white/70">Role: {role}</p>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-lg font-medium">Welcome to your portfolio overview.</p>
          <p className="mt-2 text-sm text-white/60">
            Add a listings feed or saved properties summary here.
          </p>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
