import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api, { errorMessage } from '../api'
import { useToast } from '../toast'
import { Spinner, STATUS_LABEL, PRIORITY_LABEL } from '../components/common'

const empty = { title: '', description: '', status: 'TODO', priority: 'MEDIUM', dueDate: '' }

export default function TaskForm() {
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()
  const toast = useToast()
  const [form, setForm] = useState(empty)
  const [loading, setLoading] = useState(editing)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  useEffect(() => {
    if (!editing) return
    api.get(`/tasks/${id}`)
      .then((r) => setForm({ ...r.data, description: r.data.description || '', dueDate: r.data.dueDate || '' }))
      .catch((e) => { toast.error(errorMessage(e)); navigate('/tasks', { replace: true }) })
      .finally(() => setLoading(false))
  }, [id])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    const body = {
      title: form.title, description: form.description || null,
      status: form.status, priority: form.priority, dueDate: form.dueDate || null,
    }
    try {
      const { data } = editing ? await api.put(`/tasks/${id}`, body) : await api.post('/tasks', body)
      toast.success(editing ? 'Task saved' : 'Task created')
      navigate(`/tasks/${data.id}`)
    } catch (err) {
      setError(errorMessage(err))
    } finally { setBusy(false) }
  }

  if (loading) return <Spinner />

  return (
    <>
      <div className="page-head"><h1>{editing ? 'Edit task' : 'New task'}</h1></div>
      <form className="panel form-card" onSubmit={submit}>
        {error && <div className="form-error" role="alert">{error}</div>}
        <label>Title<input required maxLength={150} value={form.title} onChange={set('title')} /></label>
        <label>Description<textarea rows={5} value={form.description} onChange={set('description')} /></label>
        <div className="form-row">
          <label>Status
            <select value={form.status} onChange={set('status')}>
              {Object.entries(STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <label>Priority
            <select value={form.priority} onChange={set('priority')}>
              {Object.entries(PRIORITY_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <label>Due date<input type="date" value={form.dueDate} onChange={set('dueDate')} /></label>
        </div>
        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={() => navigate(-1)}>Cancel</button>
          <button className="btn primary" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Create task'}</button>
        </div>
      </form>
    </>
  )
}
