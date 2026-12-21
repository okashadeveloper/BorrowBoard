import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { routes } from '../../routes'
import { useBorrowBoard } from '../../store/useBorrowBoard'
import { useTheme } from '../../theme/useTheme'
import { FeedbackProvider, useFeedback } from './feedback'
import { AddUserForm } from './AddUserForm'

const links = [
  { path: routes.browse, label: 'Browse' },
  { path: routes.myStuff, label: 'My Stuff' },
  { path: routes.dashboard, label: 'Dashboard' },
]

function Navigation() {
  const { state, switchUser } = useBorrowBoard()
  const { mode, toggleMode } = useTheme()
  const announce = useFeedback()
  const [addingUser, setAddingUser] = useState(false)

  return (
    <header className="app-header">
      <div className="header-content">
        <NavLink to={routes.browse} className="brand"><span aria-hidden="true" className="brand-mark">✓</span>BorrowBoard</NavLink>
        <nav aria-label="Main navigation" className="nav-links">
          {links.map(({ path, label }) => (
            <NavLink key={path} to={path} end className="nav-link">{label}</NavLink>
          ))}
        </nav>
        <div className="header-controls">
          <label className="user-picker">
            <span>Switch user</span>
            <select value={state.currentUserId} onChange={event => {
              announce(switchUser(event.target.value), 'Active user switched.')
            }}>
              {state.users.map(user => <option key={user.id} value={user.id}>{user.name}{user.campusTag ? ` · ${user.campusTag}` : ''}</option>)}
            </select>
          </label>
          <button type="button" className="button button-secondary" onClick={() => setAddingUser(true)}>Add user</button>
          <button type="button" className="button button-secondary theme-button" aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleMode}>
            <span aria-hidden="true">{mode === 'dark' ? '☀' : '☾'}</span>
          </button>
        </div>
      </div>
      {addingUser && <AddUserForm onClose={() => setAddingUser(false)} />}
    </header>
  )
}

export default function AppLayout() {
  return (
    <FeedbackProvider>
      <Navigation />
      <main className="app-main">
        <Outlet />
      </main>
    </FeedbackProvider>
  )
}
