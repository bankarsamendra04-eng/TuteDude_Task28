import { useState } from 'react'
import { Link } from 'react-router-dom'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [submittedEmail, setSubmittedEmail] = useState('')

  const validate = () => {
    const nextErrors = {}

    if (!email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      nextErrors.password = 'Password is required.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedEmail('')
      return
    }

    setSubmittedEmail(email.trim())
  }

  return (
    <div className="auth-wrapper">
      <section className="auth-card" aria-labelledby="login-heading">
        <div className="page-header" style={{ marginBottom: '1.25rem' }}>
          <h1 id="login-heading" className="page-title">
            Log in
          </h1>
          <p className="page-subtitle">
            Sign in to access your Waymark journal workspace.
          </p>
        </div>

        {submittedEmail && (
          <div className="alert alert-success" role="status">
            Form validated for <strong>{submittedEmail}</strong>. Client-side
            validation only (no backend authentication).{' '}
            <Link to="/dashboard">Go to Dashboard</Link>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="login-email" className="form-label">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p id="login-email-error" className="field-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="login-password" className="form-label">
              Password
            </label>
            <div className="password-field">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'login-password-error' : undefined
                }
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && (
              <p id="login-password-error" className="field-error" role="alert">
                {errors.password}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary full-width">
            Log in
          </button>
        </form>

        <p className="auth-footer-text">
          New to Waymark? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </div>
  )
}

export default Login
