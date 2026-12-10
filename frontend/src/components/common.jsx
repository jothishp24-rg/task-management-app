import { Link } from 'react-router-dom'
import { Calendar, ClipboardList } from 'lucide-react'

export const STATUS_LABEL = { TODO: 'To Do', IN_PROGRESS: 'In Progress', COMPLETED: 'Completed' }
export const PRIORITY_LABEL = { LOW: 'Low', MEDIUM: 'Medium', HIGH: 'High' }

export const isOverdue = (t) =>
  t.status !== 'COMPLETED' && t.dueDate && t.dueDate < new Date().toISOString().slice(0, 10)

export const fmtDate = (d) =>
  d ? new Date(d.length === 10 ? d + 'T00:00:00' : d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : 'No due date'

export const StatusBadge = ({ status }) => <span className={`badge s-${status}`}>{STATUS_LABEL[status]}</span>
export const PriorityBadge = ({ priority }) => <span className={`badge p-${priority}`}>{PRIORITY_LABEL[priority]}</span>

export function Spinner({ label = 'Loading' }) {
  return <div className="loading" role="status"><span className="spinner" />{label}…</div>
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="empty">
      <ClipboardList size={36} />
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  )
}

export function TaskRow({ task, onStatus }) {
  return (
    <div className={`task-card pr-${task.priority}`}>
      <div className="task-main">
        <Link to={`/tasks/${task.id}`} className="task-title">{task.title}</Link>
        {task.description && <p className="task-desc">{task.description}</p>}
        <div className="task-meta">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
          <span className={`due ${isOverdue(task) ? 'overdue' : ''}`}>
            <Calendar size={14} /> {fmtDate(task.dueDate)}{isOverdue(task) ? ' · overdue' : ''}
          </span>
        </div>
      </div>
      {onStatus && (
        <select aria-label="Change status" value={task.status} onChange={(e) => onStatus(task, e.target.value)}>
          {Object.entries(STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      )}
    </div>
  )
}
