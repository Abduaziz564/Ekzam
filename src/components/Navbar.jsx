import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  FaBars,
  FaChevronDown,
  FaGauge,
  FaHouse,
  FaList,
  FaPlus,
  FaRightFromBracket,
  FaUserShield,
  FaXmark,
} from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext'
import { initials } from '../utils/format'
import LanguageSwitcher from './LanguageSwitcher'

const linkIcons = {
  '/': FaHouse,
  '/listings': FaList,
  '/add': FaPlus,
  '/dashboard': FaGauge,
  '/admin': FaUserShield,
}

export default function Navbar() {
  const { t } = useTranslation()
  const { user, isAdmin, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const { pathname } = useLocation()
  const userMenuRef = useRef(null)

  useEffect(() => {
    setMenuOpen(false)
    setUserOpen(false)
  }, [pathname])

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setUserOpen(false)
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/listings', label: t('nav.listings') },
    { to: '/add', label: t('nav.add'), auth: true },
    { to: '/dashboard', label: t('nav.dashboard'), auth: true },
    { to: '/admin', label: t('nav.admin'), admin: true },
  ].filter((link) => {
    if (link.admin) return isAdmin
    if (link.auth) return Boolean(user)
    return true
  })

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-brand-50 text-brand-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  const handleLogout = () => {
    setUserOpen(false)
    setMenuOpen(false)
    logout()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="UyOldi">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
            <FaHouse className="h-4 w-4" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Uy<span className="text-brand-600">Oldi</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          {user ? (
            <div className="relative hidden md:block" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserOpen((value) => !value)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-left transition hover:border-slate-300 hover:bg-slate-50"
                aria-expanded={userOpen}
                aria-haspopup="menu"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                  {initials(user.name)}
                </span>
                <span className="max-w-[110px] truncate text-sm font-medium text-slate-700">
                  {user.name}
                </span>
                <FaChevronDown
                  className={`h-3 w-3 text-slate-400 transition-transform ${
                    userOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {userOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5"
                >
                  <div className="border-b border-slate-100 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-slate-800">{user.name}</p>
                    <p className="truncate text-xs text-slate-500">{user.email}</p>
                    {isAdmin && (
                      <span className="chip mt-2 bg-brand-50 text-brand-700">
                        {t('admin.roleAdmin')}
                      </span>
                    )}
                  </div>
                  <div className="p-1.5">
                    <Link
                      to="/dashboard"
                      role="menuitem"
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                    >
                      <FaGauge className="h-4 w-4" />
                      {t('nav.dashboard')}
                    </Link>
                    <Link
                      to="/add"
                      role="menuitem"
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                    >
                      <FaPlus className="h-4 w-4" />
                      {t('nav.add')}
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        role="menuitem"
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                      >
                        <FaUserShield className="h-4 w-4" />
                        {t('nav.admin')}
                      </Link>
                    )}
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <FaRightFromBracket className="h-4 w-4" />
                      {t('nav.logout')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/login" className="btn-ghost">
                {t('nav.login')}
              </Link>
              <Link to="/register" className="btn-primary !px-3 !py-2">
                {t('nav.register')}
              </Link>
            </div>
          )}

          <button
            type="button"
            className="btn-ghost !px-2.5 lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={t('common.menu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <FaXmark className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="animate-fade-down border-t border-slate-200 bg-white lg:hidden"
        >
          <div className="container-page flex flex-col gap-1 py-3">
            {links.map((link) => {
              const Icon = linkIcons[link.to]
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {link.label}
                </NavLink>
              )
            })}

            <div className="mt-2 border-t border-slate-100 pt-3">
              {user ? (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                      {initials(user.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">{user.name}</p>
                      <p className="truncate text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-secondary shrink-0 !px-3"
                  >
                    <FaRightFromBracket className="h-4 w-4" />
                    {t('nav.logout')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/login" className="btn-secondary">
                    {t('nav.login')}
                  </Link>
                  <Link to="/register" className="btn-primary">
                    {t('nav.register')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
