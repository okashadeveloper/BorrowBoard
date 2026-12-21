import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom'
import { routes } from './routes'
import './styles/theme.css'

const pages = [
  { path: routes.browse, label: 'Browse' },
  { path: routes.myStuff, label: 'My Stuff' },
  { path: routes.dashboard, label: 'Dashboard' },
]

function App() {
  return (
    <HashRouter>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <span className="font-heading text-lg font-bold">BorrowBoard</span>
          <nav aria-label="Main navigation" className="flex gap-4">
            {pages.map(page => <NavLink key={page.path} to={page.path} end className={({isActive}) => isActive ? 'font-semibold text-primary' : 'text-muted'}>{page.label}</NavLink>)}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10">
        <Routes>
          {pages.map(page => <Route key={page.path} path={page.path} element={<h1 className="font-heading text-3xl font-bold">{page.label}</h1>} />)}
        </Routes>
      </main>
    </HashRouter>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
