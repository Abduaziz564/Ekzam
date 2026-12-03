import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaLocationDot, FaBed, FaRulerCombined, FaEye } from 'react-icons/fa6'
import { localized, formatPrice } from '../utils/format'
import { fallbackImages } from '../data/images'
import TypeIcon from './TypeIcon'
import StatusBadge from './StatusBadge'

export default function PropertyCard({ listing, showStatus = false }) {
  const { t, i18n } = useTranslation()
  const image = listing.images?.[0] || fallbackImages[listing.type] || fallbackImages.dom

  return (
    <Link
      to={`/listings/${listing.id}`}
      className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
    >
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={localized(listing.title, i18n.language)}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900/70 to-transparent" />
        <span className="chip absolute left-3 top-3 bg-white/95 text-slate-700 shadow-sm">
          <TypeIcon type={listing.type} className="h-3.5 w-3.5 text-brand-600" />
          {t(`types.${listing.type}`)}
        </span>
        {showStatus && (
          <span className="absolute right-3 top-3">
            <StatusBadge status={listing.status} />
          </span>
        )}
        <span className="absolute bottom-3 left-3 text-lg font-extrabold text-white drop-shadow">
          {formatPrice(listing.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 font-semibold text-slate-900 transition group-hover:text-brand-600">
          {localized(listing.title, i18n.language)}
        </h3>
        <p className="mt-1 line-clamp-1 flex items-center gap-1 text-sm text-slate-500">
          <FaLocationDot className="h-3.5 w-3.5 shrink-0 text-brand-500" />
          {listing.address}, {t(`districts.${listing.district}`)}
        </p>

        <div className="mt-auto flex items-center gap-4 border-t border-slate-100 pt-3 text-sm text-slate-600">
          <span className="flex items-center gap-1.5">
            <FaBed className="h-4 w-4 text-slate-400" />
            {listing.rooms} {t('common.rooms').toLowerCase()}
          </span>
          <span className="flex items-center gap-1.5">
            <FaRulerCombined className="h-4 w-4 text-slate-400" />
            {listing.area} {t('common.sqm')}
          </span>
          <span className="ml-auto flex items-center gap-1.5 text-slate-400">
            <FaEye className="h-3.5 w-3.5" />
            {listing.views || 0}
          </span>
        </div>
      </div>
    </Link>
  )
}
