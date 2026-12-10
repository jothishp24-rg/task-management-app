import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Pencil, Trash2, ArrowLeft } from 'lucide-react'
import api, { errorMessage } from '../api'
import { useToast } from '../toast'
import { Spinner, StatusBadge, PriorityBadge, fmtDate, isOverdue, STATUS_LABEL } from '../components/common'

export default function TaskDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [task, setTask] = useState(null)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    api.get(`/tasks/${id}`).then((r) => setTask(r.data))
      .catch((e) => { toast.error(errorMessage(e)); navigate('/tasks', { replace: true }) })
  }, [id])

  const changeStatus = async (status) => {
    try { const { data } = await api.patch(`/tasks/${id}/status`, { status }); setTask(data); toast.success('Status updated') }
    catch (e) { toast.error(errorMessage(e)) }
  }

  const remove = async () => {
    try { await api.delete(`/tasks/${id}`); toast.success('Task deleted'); navigate('/tasks') }
    catch (e) { toast.error(errorMessage(e)) }
  }

  if (!task) return <Spinner />

  return (
    <>
      <Link to="/tasks" className="back"><ArrowLeft size={16} /> All tasks</Link>
      <div className="panel detail">
        <div className="page-head">
          <h1>{task.title}</h1>
          <div className="row-gap">
            <Link to={`/tasks/${id}/edit`} className="btn ghost"><Pencil size={16} /> Edit</Link>
            <button className="btn danger" onClick={() => setConfirming(true)}><Trash2 size={16} /> Delete</button>
          </div>
        </div>
        <div className="task-meta"><StatusBadge status={task.status} /><PriorityBadge priority={task.priority} /></div>
        <p className="detail-desc">{task.description || 'No description added.'}</p>
        <dl className="facts">
          <div><dt>Due date</dt><dd className={isOverdue(task) ? 'overdue' : ''}>{fmtDate(task.dueDate)}{isOverdue(task) ? ' (overdue)' : ''}</dd></div>
          <div><dt>Created</dt><dd>{fmtDate(task.createdAt)}</dd></div>
          <div><dt>Last updated</dt><dd>{fmtDate(task.updatedAt)}</dd></div>
        </dl>
        <label className="inline-field">Change status
          <select value={task.status} onChange={(e) => changeStatus(e.target.value)}>
            {Object.entries(STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>

      {confirming && (
        <div className="modal-wrap" onClick={() => setConfirming(false)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <h3>Delete this task?</h3>
            <p className="muted">"{task.title}" will be permanently removed.</p>
            <div className="form-actions">
              <button className="btn ghost" onClick={() => setConfirming(false)}>Keep task</button>
              <button className="btn danger" onClick={remove}>Delete task</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
