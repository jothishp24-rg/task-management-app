import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CheckSquare } from 'lucide-react'
import { useAuth } from '../auth'
import { useToast } from '../toast'
import { errorMessage } from '../api'

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const { login, register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (isRegister && form.password.length < 8) return setError('Password must be at least 8 characters')
    setBusy(true)
    try {
      if (isRegister) await register(form.name, form.email, form.password)
      else await login(form.email, form.password)
      toast.success(isRegister ? 'Account created. Welcome to TaskFlow!' : 'Welcome back!')
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <Link to="/" className="brand"><CheckSquare size={22} /> TaskFlow</Link>
        <h2>{isRegister ? 'Create your account' : 'Log in'}</h2>
        {error && <div className="form-error" role="alert">{error}</div>}
        {isRegister && (
          <label>Name<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
        )}
        <label>Email<input required type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
        <label>Password
          <input required type="password" value={form.password} onChange={set('password')}
            autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 8 : undefined} />
        </label>
        <button className="btn primary lg" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}</button>
        <p className="auth-alt">
          {isRegister ? <>Already registered? <Link to="/login">Log in</Link></> : <>New here? <Link to="/register">Create an account</Link></>}
        </p>
      </form>
    </div>
  )
}
