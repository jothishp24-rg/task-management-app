import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'
import { useToast } from '../toast'

export default function Settings() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light')

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('taskflow_theme', next)
    setTheme(next)
    toast.success(`${next === 'dark' ? 'Dark' : 'Light'} mode on`)
  }

  return (
    <>
      <div className="page-head"><h1>Settings</h1></div>
      <div className="panel setting-row">
        <div><h3>Dark mode</h3><p className="muted">Easier on the eyes in low light. Saved on this device.</p></div>
        <button role="switch" aria-checked={theme === 'dark'} className={`switch ${theme === 'dark' ? 'on' : ''}`} onClick={toggle}><i /></button>
      </div>
      <div className="panel setting-row">
        <div><h3>Log out</h3><p className="muted">End your session on this device.</p></div>
        <button className="btn ghost" onClick={() => { logout(); navigate('/login') }}>Log out</button>
      </div>
    </>
  )
}
