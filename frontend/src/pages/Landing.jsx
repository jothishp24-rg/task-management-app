import { Link } from 'react-router-dom'
import { CheckSquare, ShieldCheck, BarChart3, Filter } from 'lucide-react'

export default function Landing() {
  return (
    <div className="landing">
      <header className="land-nav">
        <span className="brand"><CheckSquare size={22} /> TaskFlow</span>
        <div>
          <Link to="/login" className="btn ghost">Log in</Link>
          <Link to="/register" className="btn primary">Create account</Link>
        </div>
      </header>
      <section className="hero">
        <h1>Know what's due,<br />before it's late.</h1>
        <p>TaskFlow keeps your tasks, deadlines and progress in one place. Each account is private: you only ever see your own work.</p>
        <div className="hero-cta">
          <Link to="/register" className="btn primary lg">Start for free</Link>
          <Link to="/login" className="btn ghost lg">I have an account</Link>
        </div>
      </section>
      <section className="features">
        <div><BarChart3 size={22} /><h3>Live dashboard</h3><p>Totals, overdue work and completion rate, calculated from your saved tasks.</p></div>
        <div><Filter size={22} /><h3>Search, filter, sort</h3><p>Find any task by text, status or priority, and order by due date.</p></div>
        <div><ShieldCheck size={22} /><h3>Private by design</h3><p>Every request is checked against your login on the server.</p></div>
      </section>
    </div>
  )
}
