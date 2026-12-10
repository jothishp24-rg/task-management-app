import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ListTodo, Loader, CheckCircle2, AlertTriangle, Layers, Plus } from 'lucide-react'
import api, { errorMessage } from '../api'
import { useAuth } from '../auth'
import { useToast } from '../toast'
import { Spinner, EmptyState, TaskRow, fmtDate, PriorityBadge } from '../components/common'
import Donut from '../components/Donut'

export default function Dashboard() {
  const { user } = useAuth()
  const toast = useToast()
  const [s, setS] = useState(null)

  useEffect(() => {
    api.get('/dashboard/stats').then((r) => setS(r.data)).catch((e) => toast.error(errorMessage(e)))
  }, [])

  if (!s) return <Spinner label="Loading dashboard" />

  const cards = [
    { label: 'Total tasks', value: s.total, icon: Layers, cls: 'c-total' },
    { label: 'To do', value: s.todo, icon: ListTodo, cls: 'c-todo' },
    { label: 'In progress', value: s.inProgress, icon: Loader, cls: 'c-prog' },
    { label: 'Completed', value: s.completed, icon: CheckCircle2, cls: 'c-done' },
    { label: 'Overdue', value: s.overdue, icon: AlertTriangle, cls: 'c-over' },
  ]

  return (
    <>
      <div className="page-head">
        <div><h1>Hi, {user.name.split(' ')[0]}</h1><p className="muted">Here's where your work stands today.</p></div>
        <Link to="/tasks/new" className="btn primary"><Plus size={18} /> New task</Link>
      </div>

      <div className="stat-grid">
        {cards.map(({ label, value, icon: Icon, cls }) => (
          <div key={label} className={`stat ${cls}`}><Icon size={20} /><b>{value}</b><span>{label}</span></div>
        ))}
      </div>

      <div className="two-col">
        <section className="panel">
          <h2>Progress</h2>
          <div className="progress"><div style={{ width: `${s.completionPercentage}%` }} /></div>
          <p className="muted">{s.completionPercentage}% of your tasks are completed</p>
          <Donut todo={s.todo} inProgress={s.inProgress} completed={s.completed} />
        </section>

        <section className="panel">
          <h2>Upcoming deadlines</h2>
          {s.upcomingDeadlines.length === 0 ? (
            <p className="muted">No upcoming deadlines. Add a due date to a task to see it here.</p>
          ) : (
            <ul className="mini-list">
              {s.upcomingDeadlines.map((t) => (
                <li key={t.id}><Link to={`/tasks/${t.id}`}>{t.title}</Link><span>{fmtDate(t.dueDate)}</span><PriorityBadge priority={t.priority} /></li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="panel">
        <h2>Recent tasks</h2>
        {s.recentTasks.length === 0 ? (
          <EmptyState title="No tasks yet" text="Create your first task to start tracking your work."
            action={<Link to="/tasks/new" className="btn primary">Create a task</Link>} />
        ) : (
          <div className="task-list">{s.recentTasks.map((t) => <TaskRow key={t.id} task={t} />)}</div>
        )}
      </section>
    </>
  )
}
