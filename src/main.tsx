import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './components/Layout/AppLayout'
import BrowsePage from './pages/BrowsePage'
import DashboardPage from './pages/DashboardPage'
import MyStuffPage from './pages/MyStuffPage'
import { routes } from './routes'
import './styles/theme.css'
import './styles/app.css'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path={routes.browse} element={<BrowsePage />} />
          <Route path={routes.myStuff} element={<MyStuffPage />} />
          <Route path={routes.dashboard} element={<DashboardPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
