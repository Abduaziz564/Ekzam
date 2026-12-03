import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  FaCircleCheck,
  FaEye,
  FaHouse,
  FaLocationDot,
  FaPlus,
  FaTrash,
} from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext'
import { useListings } from '../context/ListingsContext'
import { fallbackImages } from '../data/images'
import { formatPrice, localized } from '../utils/format'
import StatusBadge from '../components/StatusBadge'

export default function Dashboard() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const { listings, deleteListing } = useListings()
  const location = useLocation()

  const myListings = listings
    .filter((item) => item.userId === user?.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const stats = [
    { label: t('dashboard.total'), value: myListings.length, color: 'text-slate-900' },
    {
      label: t('dashboard.active'),
      value: myListings.filter((item) => item.status === 'approved').length,
      color: 'text-emerald-600',
    },
    {
      label: t('dashboard.pending'),
      value: myListings.filter((item) => item.status === 'pending').length,
      color: 'text-amber-600',
    },
  ]

  const handleDelete = (id) => {
    if (window.confirm(t('dashboard.deleteConfirm'))) {
      deleteListing(id)
    }
  }

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-brand-600">
            {t('dashboard.welcome')}, {user?.name}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
            {t('dashboard.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{t('dashboard.subtitle')}</p>
        </div>
        <Link to="/add" className="btn-primary">
          <FaPlus className="h-4 w-4" />
          {t('dashboard.add')}
        </Link>
      </div>

      {location.state?.created && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <FaCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          {t('dashboard.successCreated')}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className={`mt-1 text-3xl font-extrabold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {myListings.length === 0 ? (
        <div className="card mt-6 flex flex-col items-center justify-center px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-600">
            <FaHouse className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-lg font-bold text-slate-900">{t('dashboard.empty')}</h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">{t('dashboard.emptyText')}</p>
          <Link to="/add" className="btn-primary mt-5">
            <FaPlus className="h-4 w-4" />
            {t('dashboard.add')}
          </Link>
        </div>
      ) : (
        <div className="card mt-6 divide-y divide-slate-100 overflow-hidden">
          {myListings.map((listing) => (
            <div
              key={listing.id}
              className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
            >
              <Link
                to={`/listings/${listing.id}`}
                className="h-24 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-32"
              >
                <img
                  src={listing.images?.[0] || fallbackImages[listing.type]}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/listings/${listing.id}`}
                    className="line-clamp-1 font-semibold text-slate-900 hover:text-brand-600"
                  >
                    {localized(listing.title, i18n.language)}
                  </Link>
                  <StatusBadge status={listing.status} />
                </div>
                <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                  <FaLocationDot className="h-3.5 w-3.5 text-brand-500" />
                  {listing.address}, {t(`districts.${listing.district}`)}
                </p>
                <p className="mt-1 text-sm font-bold text-brand-600">
                  {formatPrice(listing.price)}
                  <span className="ml-3 font-normal text-slate-400">
                    {listing.area} {t('common.sqm')} · {listing.rooms} {t('common.rooms').toLowerCase()}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                <Link to={`/listings/${listing.id}`} className="btn-secondary !px-3 !py-2">
                  <FaEye className="h-4 w-4" />
                  {t('common.view')}
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(listing.id)}
                  className="btn-danger !px-3 !py-2"
                >
                  <FaTrash className="h-4 w-4" />
                  {t('common.delete')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
