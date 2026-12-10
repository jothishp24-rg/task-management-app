import { useEffect, useState } from 'react'
import api, { errorMessage } from '../api'
import { useAuth } from '../auth'
import { useToast } from '../toast'

export default function Profile() {
  const { user } = useAuth()
  const toast = useToast()
  const [total, setTotal] = useState(null)
  useEffect(() => {
    api.get('/dashboard/stats').then((r) => setTotal(r.data)).catch((e) => toast.error(errorMessage(e)))
  }, [])
  return (
    <>
      <div className="page-head"><h1>Profile</h1></div>
      <div className="panel profile">
        <div className="avatar big">{user.name[0].toUpperCase()}</div>
        <div>
          <h2>{user.name}</h2>
          <p className="muted">{user.email}</p>
        </div>
      </div>
      {total && (
        <div className="stat-grid three">
          <div className="stat c-total"><b>{total.total}</b><span>Tasks created</span></div>
          <div className="stat c-done"><b>{total.completed}</b><span>Completed</span></div>
          <div className="stat c-prog"><b>{total.completionPercentage}%</b><span>Completion rate</span></div>
        </div>
      )}
    </>
  )
}
