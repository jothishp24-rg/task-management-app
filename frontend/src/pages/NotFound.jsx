import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="auth-page">
      <div className="auth-card center">
        <h1 className="nf">404</h1>
        <h2>Page not found</h2>
        <p className="muted">That address doesn't exist. It may have been moved or typed incorrectly.</p>
        <Link to="/" className="btn primary">Go to home</Link>
      </div>
    </div>
  )
}
