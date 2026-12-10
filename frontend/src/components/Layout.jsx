import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, ListChecks, PlusCircle, User, Settings, LogOut, Menu, X, CheckSquare } from 'lucide-react'
import { useAuth } from '../auth'

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tasks', icon: ListChecks, label: 'All tasks', end: true },
  { to: '/tasks/new', icon: PlusCircle, label: 'New task' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const out = () => { logout(); navigate('/login') }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
        <span className="brand"><CheckSquare size={20} /> TaskFlow</span>
      </header>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="side-head">
          <span className="brand"><CheckSquare size={22} /> TaskFlow</span>
          <button className="icon-btn mobile-only" onClick={() => setOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
        <nav>
          {links.map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="side-foot">
          <div className="avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div className="who"><strong>{user?.name}</strong><span>{user?.email}</span></div>
          <button className="icon-btn" onClick={out} aria-label="Log out" title="Log out"><LogOut size={18} /></button>
        </div>
      </aside>
      <main className="content"><Outlet /></main>
    </div>
  )
}
