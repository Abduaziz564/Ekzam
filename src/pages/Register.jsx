import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaEnvelope, FaLock, FaPhone, FaUser, FaUserPlus } from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext'
import AuthShell from '../components/AuthShell'

export default function Register() {
  const { t } = useTranslation()
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  })
  const [error, setError] = useState('')

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError(t('auth.fillAll'))
      return
    }
    if (form.password.length < 6) {
      setError(t('auth.shortPass'))
      return
    }
    if (form.password !== form.confirm) {
      setError(t('auth.mismatch'))
      return
    }

    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
      phone: form.phone,
    })

    if (!result.ok) {
      setError(t(`auth.${result.error}`))
      return
    }

    navigate('/dashboard', { replace: true })
  }

  return (
    <AuthShell>
      <h1 className="text-2xl font-extrabold text-slate-900">{t('auth.registerTitle')}</h1>
      <p className="mt-1 text-sm text-slate-500">{t('auth.registerSubtitle')}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="register-name" className="label">
            {t('auth.name')}
          </label>
          <div className="relative">
            <FaUser className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="register-name"
              type="text"
              className="input pl-9"
              placeholder={t('auth.namePh')}
              value={form.name}
              onChange={(event) => update('name', event.target.value)}
              autoComplete="name"
            />
          </div>
        </div>

        <div>
          <label htmlFor="register-email" className="label">
            {t('auth.email')}
          </label>
          <div className="relative">
            <FaEnvelope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="register-email"
              type="email"
              className="input pl-9"
              placeholder={t('auth.emailPh')}
              value={form.email}
              onChange={(event) => update('email', event.target.value)}
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <label htmlFor="register-phone" className="label">
            {t('auth.phone')} <span className="text-slate-400">({t('common.optional')})</span>
          </label>
          <div className="relative">
            <FaPhone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="register-phone"
              type="tel"
              className="input pl-9"
              placeholder={t('auth.phonePh')}
              value={form.phone}
              onChange={(event) => update('phone', event.target.value)}
              autoComplete="tel"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="register-password" className="label">
              {t('auth.password')}
            </label>
            <div className="relative">
              <FaLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="register-password"
                type="password"
                className="input pl-9"
                placeholder={t('auth.passwordPh')}
                value={form.password}
                onChange={(event) => update('password', event.target.value)}
                autoComplete="new-password"
              />
            </div>
          </div>
          <div>
            <label htmlFor="register-confirm" className="label">
              {t('auth.confirmPassword')}
            </label>
            <div className="relative">
              <FaLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="register-confirm"
                type="password"
                className="input pl-9"
                placeholder={t('auth.passwordPh')}
                value={form.confirm}
                onChange={(event) => update('confirm', event.target.value)}
                autoComplete="new-password"
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
        )}

        <button type="submit" className="btn-primary w-full !py-3">
          <FaUserPlus className="h-4 w-4" />
          {t('auth.registerBtn')}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="font-semibold text-brand-600 hover:underline">
          {t('auth.loginBtn')}
        </Link>
      </p>
    </AuthShell>
  )
}
