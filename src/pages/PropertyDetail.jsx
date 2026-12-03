import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  FaArrowLeft,
  FaBed,
  FaBuilding,
  FaCalendarDays,
  FaCircleInfo,
  FaEye,
  FaLocationDot,
  FaPhone,
  FaRulerCombined,
  FaUser,
} from 'react-icons/fa6'
import { useListings } from '../context/ListingsContext'
import { fallbackImages } from '../data/images'
import { formatDate, formatPrice, localized } from '../utils/format'
import StatusBadge from '../components/StatusBadge'
import TypeIcon from '../components/TypeIcon'
import MapView from '../components/MapView'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'

export default function PropertyDetail() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const { listings, incrementViews } = useListings()
  const listing = listings.find((item) => item.id === id)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    setActiveImage(0)
    if (id) incrementViews(id)
  }, [id])

  if (!listing) {
    return (
      <div className="container-page py-20">
        <div className="card mx-auto max-w-lg p-10 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-slate-400">
            <FaCircleInfo className="h-6 w-6" />
          </span>
          <h1 className="mt-4 text-xl font-bold text-slate-900">{t('common.notFound')}</h1>
          <p className="mt-2 text-sm text-slate-500">{t('detail.notFoundText')}</p>
          <Link to="/listings" className="btn-primary mt-5">
            <FaArrowLeft className="h-4 w-4" />
            {t('detail.back')}
          </Link>
        </div>
      </div>
    )
  }

  const images =
    listing.images?.length > 0
      ? listing.images
      : [fallbackImages[listing.type] || fallbackImages.dom]

  const similar = listings
    .filter(
      (item) =>
        item.id !== listing.id &&
        item.status === 'approved' &&
        (item.type === listing.type || item.district === listing.district),
    )
    .slice(0, 3)

  const specs = [
    { icon: FaBed, label: t('common.rooms'), value: listing.rooms },
    { icon: FaRulerCombined, label: t('common.area'), value: `${listing.area} ${t('common.sqm')}` },
    {
      icon: FaBuilding,
      label: t('common.floor'),
      value: listing.floor
        ? `${listing.floor} / ${listing.totalFloors || '—'}`
        : `${listing.totalFloors || 1} ${t('common.floor').toLowerCase()}`,
    },
    { icon: FaEye, label: t('detail.views'), value: listing.views || 0 },
  ]

  return (
    <div className="container-page py-8 sm:py-10">
      <Link
        to="/listings"
        className="animate-fade-down inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-brand-600"
      >
        <FaArrowLeft className="h-4 w-4" />
        {t('detail.back')}
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Reveal className="card overflow-hidden">
            <div className="relative aspect-[16/10] bg-slate-100">
              <img
                src={images[activeImage]}
                alt={localized(listing.title, i18n.language)}
                className="h-full w-full object-cover"
              />
              <span className="chip absolute left-4 top-4 bg-white/95 text-slate-700 shadow">
                <TypeIcon type={listing.type} className="h-3.5 w-3.5 text-brand-600" />
                {t(`types.${listing.type}`)}
              </span>
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto p-3">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      activeImage === index ? 'border-brand-600' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </Reveal>

          <Reveal className="card p-5 sm:p-6" delay={80}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {localized(listing.title, i18n.language)}
                </h1>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                  <FaLocationDot className="h-4 w-4 text-brand-500" />
                  {listing.address}, {t(`districts.${listing.district}`)}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-2xl font-extrabold text-brand-600">
                  {formatPrice(listing.price)}
                </p>
                {listing.status !== 'approved' && (
                  <div className="mt-1">
                    <StatusBadge status={listing.status} />
                  </div>
                )}
              </div>
            </div>

            {listing.status !== 'approved' && (
              <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
                {t('status.' + listing.status)}
              </div>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {specs.map((spec) => (
                <div key={spec.label} className="rounded-xl bg-slate-50 p-3">
                  <spec.icon className="h-4 w-4 text-brand-500" />
                  <p className="mt-2 text-xs text-slate-500">{spec.label}</p>
                  <p className="text-sm font-bold text-slate-900">{spec.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="card p-5 sm:p-6">
            <h2 className="text-lg font-bold text-slate-900">{t('detail.descriptionTitle')}</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {localized(listing.description, i18n.language)}
            </p>
          </Reveal>

          <Reveal className="card p-5 sm:p-6">
            <h2 className="text-lg font-bold text-slate-900">{t('detail.mapTitle')}</h2>
            <div className="mt-3">
              <MapView
                listings={[listing]}
                center={[listing.lat, listing.lng]}
                zoom={15}
                height="360px"
              />
            </div>
          </Reveal>
        </div>

        <aside>
          <Reveal className="card sticky top-24 p-5 sm:p-6" delay={120}>
            <p className="text-sm text-slate-500">{t('common.price')}</p>
            <p className="text-3xl font-extrabold text-slate-900">{formatPrice(listing.price)}</p>

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <FaUser className="h-4 w-4 text-slate-400" />
                <span className="text-slate-500">{t('common.seller')}:</span>
                <span className="font-semibold text-slate-800">{listing.sellerName}</span>
              </p>
              <p className="flex items-center gap-2">
                <FaCalendarDays className="h-4 w-4 text-slate-400" />
                <span className="text-slate-500">{t('detail.postedAt')}:</span>
                <span className="font-semibold text-slate-800">
                  {formatDate(listing.createdAt, i18n.language)}
                </span>
              </p>
            </div>

            <a
              href={`tel:${listing.phone.replace(/\s/g, '')}`}
              className="btn-primary mt-5 w-full !py-3"
            >
              <FaPhone className="h-4 w-4" />
              {listing.phone}
            </a>

            <div className="mt-5 rounded-xl bg-slate-50 p-4">
              <p className="flex items-center gap-2 text-sm font-bold text-slate-800">
                <FaCircleInfo className="h-4 w-4 text-brand-500" />
                {t('detail.safety')}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {t('detail.safetyText')}
              </p>
            </div>
          </Reveal>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-12">
          <Reveal>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {t('detail.similar')}
            </h2>
          </Reveal>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 90}>
                <PropertyCard listing={item} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
