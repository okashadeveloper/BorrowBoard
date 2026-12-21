import { NavLink, Outlet } from 'react-router-dom'
import { routes } from '../../routes'
import { useBorrowBoard } from '../../store/useBorrowBoard'

const links = [
  { path: routes.browse, label: 'Browse' },
  { path: routes.myStuff, label: 'My Stuff' },
  { path: routes.dashboard, label: 'Dashboard' },
]

export default function AppLayout() {
  const { state } = useBorrowBoard()
  const user = state.users.find(entry => entry.id === state.currentUserId)
  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <span className="font-heading text-lg font-bold">BorrowBoard</span>
          <nav aria-label="Main navigation" className="flex gap-4">
            {links.map(({ path, label }) => (
              <NavLink key={path} to={path} end className={({ isActive }) => isActive ? 'font-semibold text-primary' : 'text-muted'}>
                {label}
              </NavLink>
            ))}
          </nav>
          {user && <span aria-label="Current user" className="text-sm font-medium text-muted">{user.name}</span>}
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10">
        <Outlet />
      </main>
    </>
  )
}
