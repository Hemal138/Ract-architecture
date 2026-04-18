import React, { useState } from 'react'
import { useAuth } from '../hook/useAuth'
import '../style/register.scss'

const Register = () => {
  const { register, error, loading, user } = useAuth()

  const [username, setUsername] = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    register({ username, email, password })
  }

  return (
    <div className="register-page">
      <div className="register-card">

        {/* corner accent (top-right) */}
        <div className="corner-tr" />

        {/* ── Header ── */}
        <div className="register-header">
          <div className="eyebrow">
            <span />
            <p>Create account</p>
          </div>
          <h2>
            Join the <em>inner</em> circle
          </h2>
          <p className="subtitle">Begin your journey — it only takes a moment.</p>
        </div>

        {/* ── Status messages ── */}
        {loading && (
          <div className="status-message loading">
            <div className="spinner" />
            Authenticating…
          </div>
        )}

        {error && (
          <div className="status-message error">
            ⚠ {error.message || 'Something went wrong'}
          </div>
        )}

        {/* ── Form ── */}
        {!loading && (
          <form className="register-form" onSubmit={handleSubmit}>

            <div className="field">
              <label htmlFor="username">Username</label>
              <div className="input-wrap">
                <input
                  id="username"
                  type="text"
                  placeholder="e.g. john_doe"
                  autoComplete="username"
                  onChange={e => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="email">Email address</label>
              <div className="input-wrap">
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <input
                  id="password"
                  type="password"
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button className="register-btn" type="submit" disabled={loading}>
              Create account
            </button>
          </form>
        )}

        {/* ── Footer ── */}
        <p className="register-footer">
          Already have an account?&nbsp;
          <a href="/login">Sign in</a>
        </p>

      </div>
    </div>
  )
}

export default Register