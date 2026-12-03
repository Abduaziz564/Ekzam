import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaEnvelope, FaLock, FaRightToBracket } from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext'
import AuthShell from '../components/AuthShell'

const demoAccounts = [
  { key: 'demoUser', email: 'user@uyoldi.uz', password: '123456' },
  { key: 'demoAdmin', email: 'admin@uyoldi.uz', password: 'admin123' },
]

export default function Login() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError(t('auth.fillAll'))
      return
    }
    const result = login(email, password)
    if (!result.ok) {
      setError(t(`auth.${result.error}`))
      return
    }
    const from = location.state?.from?.pathname
    navigate(from || (result.user.role === 'admin' ? '/admin' : '/dashboard'), { replace: true })
  }

  const fillDemo = (account) => {
    setEmail(account.email)
    setPassword(account.password)
    setError('')
  }

  return (
    <AuthShell>
      <h1 className="text-2xl font-extrabold text-slate-900">{t('auth.loginTitle')}</h1>
      <p className="mt-1 text-sm text-slate-500">{t('auth.loginSubtitle')}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="login-email" className="label">
            {t('auth.email')}
          </label>
          <div className="relative">
            <FaEnvelope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="login-email"
              type="email"
              className="input pl-9"
              placeholder={t('auth.emailPh')}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <label htmlFor="login-password" className="label">
            {t('auth.password')}
          </label>
          <div className="relative">
            <FaLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="login-password"
              type="password"
              className="input pl-9"
              placeholder={t('auth.passwordPh')}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
        )}

        <button type="submit" className="btn-primary w-full !py-3">
          <FaRightToBracket className="h-4 w-4" />
          {t('auth.loginBtn')}
        </button>
      </form>

      <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          {t('auth.demoTitle')}
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {demoAccounts.map((account) => (
            <button
              key={account.key}
              type="button"
              onClick={() => fillDemo(account)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs transition hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="block font-bold text-slate-800">{t(`auth.${account.key}`)}</span>
              <span className="block truncate text-slate-500">{account.email}</span>
              <span className="block text-slate-400">{account.password}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        {t('auth.noAccount')}{' '}
        <Link to="/register" className="font-semibold text-brand-600 hover:underline">
          {t('auth.registerBtn')}
        </Link>
      </p>
    </AuthShell>
  )
}
