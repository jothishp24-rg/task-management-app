import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import api, { errorMessage } from '../api'
import { useToast } from '../toast'
import { Spinner, EmptyState, TaskRow, STATUS_LABEL, PRIORITY_LABEL } from '../components/common'

export default function Tasks() {
  const toast = useToast()
  const [tasks, setTasks] = useState(null)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [dir, setDir] = useState('desc')

  const load = useCallback(() => {
    const params = { sortBy, dir }
    if (search.trim()) params.search = search.trim()
    if (status) params.status = status
    if (priority) params.priority = priority
    api.get('/tasks', { params }).then((r) => setTasks(r.data)).catch((e) => toast.error(errorMessage(e)))
  }, [search, status, priority, sortBy, dir])

  // Debounce so we don't call the API on every keystroke
  useEffect(() => { const id = setTimeout(load, 250); return () => clearTimeout(id) }, [load])

  const changeStatus = async (task, newStatus) => {
    try {
      await api.patch(`/tasks/${task.id}/status`, { status: newStatus })
      toast.success('Status updated')
      load()
    } catch (e) { toast.error(errorMessage(e)) }
  }

  const filtered = search || status || priority

  return (
    <>
      <div className="page-head">
        <div><h1>All tasks</h1><p className="muted">{tasks ? `${tasks.length} shown` : ''}</p></div>
        <Link to="/tasks/new" className="btn primary"><Plus size={18} /> New task</Link>
      </div>

      <div className="toolbar">
        <div className="search"><Search size={16} />
          <input placeholder="Search title or description" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search tasks" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="">All statuses</option>
          {Object.entries(STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Filter by priority">
          <option value="">All priorities</option>
          {Object.entries(PRIORITY_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort by">
          <option value="createdAt">Sort: Created</option>
          <option value="dueDate">Sort: Due date</option>
          <option value="priority">Sort: Priority</option>
          <option value="title">Sort: Title</option>
          <option value="status">Sort: Status</option>
        </select>
        <select value={dir} onChange={(e) => setDir(e.target.value)} aria-label="Sort direction">
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      {!tasks ? <Spinner label="Loading tasks" /> : tasks.length === 0 ? (
        <EmptyState
          title={filtered ? 'No tasks match these filters' : 'No tasks yet'}
          text={filtered ? 'Try a different search or clear a filter.' : 'Create a task to get started.'}
          action={!filtered && <Link to="/tasks/new" className="btn primary">Create a task</Link>} />
      ) : (
        <div className="task-list">{tasks.map((t) => <TaskRow key={t.id} task={t} onStatus={changeStatus} />)}</div>
      )}
    </>
  )
}
