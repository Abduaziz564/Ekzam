import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  FaCheck,
  FaCircleCheck,
  FaClock,
  FaHouse,
  FaTrash,
  FaUserShield,
  FaUsers,
  FaXmark,
} from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext'
import { useListings } from '../context/ListingsContext'
import { fallbackImages } from '../data/images'
import { formatDate, formatPrice, localized } from '../utils/format'
import StatusBadge from '../components/StatusBadge'

export default function Admin() {
  const { t, i18n } = useTranslation()
  const { user, users, deleteUser, toggleRole } = useAuth()
  const { listings, deleteListing, setStatus } = useListings()
  const [tab, setTab] = useState('listings')

  const pending = listings.filter((item) => item.status === 'pending').length
  const approved = listings.filter((item) => item.status === 'approved').length

  const stats = [
    { icon: FaClock, label: t('admin.statsPending'), value: pending, color: 'text-amber-600' },
    { icon: FaCircleCheck, label: t('admin.statsApproved'), value: approved, color: 'text-emerald-600' },
    { icon: FaHouse, label: t('admin.statsListings'), value: listings.length, color: 'text-slate-900' },
    { icon: FaUsers, label: t('admin.statsUsers'), value: users.length, color: 'text-brand-600' },
  ]

  const handleDeleteListing = (id) => {
    if (window.confirm(t('admin.deleteConfirm'))) deleteListing(id)
  }

  const handleDeleteUser = (id) => {
    if (window.confirm(t('admin.deleteConfirm'))) deleteUser(id)
  }

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-brand-600">
            <FaUserShield className="h-4 w-4" />
            {user?.name}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
            {t('admin.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{t('admin.subtitle')}</p>
        </div>
        <Link to="/add" className="btn-secondary">
          {t('nav.add')}
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <stat.icon className="h-4 w-4 text-slate-300" />
            </div>
            <p className={`mt-1 text-3xl font-extrabold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm sm:w-fit">
        <button
          type="button"
          onClick={() => setTab('listings')}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition sm:flex-none ${
            tab === 'listings' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <FaHouse className="h-4 w-4" />
          {t('admin.tabsListings')} ({listings.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('users')}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition sm:flex-none ${
            tab === 'users' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <FaUsers className="h-4 w-4" />
          {t('admin.tabsUsers')} ({users.length})
        </button>
      </div>

      {tab === 'listings' ? (
        <div className="card mt-5 overflow-hidden">
          {listings.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">{t('admin.noListings')}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{t('nav.listings')}</th>
                    <th className="px-4 py-3 font-semibold">{t('admin.owner')}</th>
                    <th className="px-4 py-3 font-semibold">{t('common.price')}</th>
                    <th className="px-4 py-3 font-semibold">{t('common.type')}</th>
                    <th className="px-4 py-3 font-semibold">{t('common.status')}</th>
                    <th className="px-4 py-3 text-right font-semibold">{t('common.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {listings.map((listing) => (
                    <tr key={listing.id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={listing.images?.[0] || fallbackImages[listing.type]}
                            alt=""
                            className="h-12 w-16 shrink-0 rounded-lg object-cover"
                            loading="lazy"
                          />
                          <div className="min-w-0">
                            <Link
                              to={`/listings/${listing.id}`}
                              className="line-clamp-1 font-semibold text-slate-900 hover:text-brand-600"
                            >
                              {localized(listing.title, i18n.language)}
                            </Link>
                            <p className="line-clamp-1 text-xs text-slate-500">
                              {listing.address}, {t(`districts.${listing.district}`)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{listing.sellerName}</td>
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        {formatPrice(listing.price)}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{t(`types.${listing.type}`)}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={listing.status} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          {listing.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() => setStatus(listing.id, 'approved')}
                              className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-600 transition hover:bg-emerald-100"
                              title={t('admin.approve')}
                            >
                              <FaCheck className="h-3.5 w-3.5" />
                            </button>
                          )}
                          {listing.status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() => setStatus(listing.id, 'rejected')}
                              className="rounded-lg border border-amber-200 bg-amber-50 p-2 text-amber-600 transition hover:bg-amber-100"
                              title={t('admin.reject')}
                            >
                              <FaXmark className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteListing(listing.id)}
                            className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                            title={t('common.delete')}
                          >
                            <FaTrash className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="card mt-5 overflow-hidden">
          {users.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">{t('admin.noUsers')}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{t('auth.name')}</th>
                    <th className="px-4 py-3 font-semibold">{t('auth.phone')}</th>
                    <th className="px-4 py-3 font-semibold">{t('admin.role')}</th>
                    <th className="px-4 py-3 font-semibold">{t('nav.listings')}</th>
                    <th className="px-4 py-3 font-semibold">{t('admin.joined')}</th>
                    <th className="px-4 py-3 text-right font-semibold">{t('common.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((item) => {
                    const count = listings.filter((listing) => listing.userId === item.id).length
                    const isSelf = item.id === user?.id
                    return (
                      <tr key={item.id} className="hover:bg-slate-50/60">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-slate-900">
                            {item.name}
                            {isSelf && (
                              <span className="ml-2 text-xs text-slate-400">{t('admin.self')}</span>
                            )}
                          </p>
                          <p className="text-xs text-slate-500">{item.email}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{item.phone || '—'}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`chip ${
                              item.role === 'admin'
                                ? 'bg-brand-50 text-brand-700'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {item.role === 'admin' ? t('admin.roleAdmin') : t('admin.roleUser')}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{count}</td>
                        <td className="px-4 py-3 text-slate-500">
                          {formatDate(item.createdAt, i18n.language)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => toggleRole(item.id)}
                              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                              title={t('admin.role')}
                            >
                              <FaUserShield className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => handleDeleteUser(item.id)}
                              className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
                              title={t('common.delete')}
                            >
                              <FaTrash className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
