import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaList, FaMagnifyingGlass, FaMap } from 'react-icons/fa6'
import { useListings } from '../context/ListingsContext'
import { districtCenters } from '../data/images'
import { localized } from '../utils/format'
import Filters from '../components/Filters'
import PropertyCard from '../components/PropertyCard'
import MapView from '../components/MapView'
import Reveal from '../components/Reveal'

const defaultFilters = {
  keyword: '',
  type: 'all',
  district: 'all',
  minPrice: '',
  maxPrice: '',
  rooms: 'all',
  sort: 'newest',
}

export default function Listings() {
  const { t, i18n } = useTranslation()
  const { listings } = useListings()
  const [searchParams] = useSearchParams()
  const search = searchParams.toString()
  const [view, setView] = useState('grid')

  const [filters, setFilters] = useState(() => ({
    ...defaultFilters,
    keyword: searchParams.get('keyword') || '',
    type: searchParams.get('type') || 'all',
    district: searchParams.get('district') || 'all',
  }))

  useEffect(() => {
    const params = new URLSearchParams(search)
    setFilters((prev) => ({
      ...prev,
      keyword: params.get('keyword') || '',
      type: params.get('type') || 'all',
      district: params.get('district') || 'all',
    }))
  }, [search])

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const handleReset = () => setFilters({ ...defaultFilters })

  const filtered = useMemo(() => {
    const keyword = filters.keyword.trim().toLowerCase()
    const min = Number(filters.minPrice) || 0
    const max = Number(filters.maxPrice) || 0

    const result = listings.filter((listing) => {
      if (listing.status !== 'approved') return false
      if (filters.type !== 'all' && listing.type !== filters.type) return false
      if (filters.district !== 'all' && listing.district !== filters.district) return false
      if (min && listing.price < min) return false
      if (max && listing.price > max) return false
      if (filters.rooms !== 'all' && listing.rooms < Number(filters.rooms)) return false
      if (keyword) {
        const haystack = [
          localized(listing.title, i18n.language),
          listing.address,
          t(`districts.${listing.district}`),
          t(`types.${listing.type}`),
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(keyword)) return false
      }
      return true
    })

    return result.sort((a, b) => {
      if (filters.sort === 'priceAsc') return a.price - b.price
      if (filters.sort === 'priceDesc') return b.price - a.price
      return new Date(b.createdAt) - new Date(a.createdAt)
    })
  }, [listings, filters, i18n.language, t])

  const mapCenter =
    filters.district !== 'all' && districtCenters[filters.district]
      ? districtCenters[filters.district]
      : [41.28, 69.24]

  return (
    <div className="container-page py-8 sm:py-10">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {t('nav.listings')}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {t('filters.found', { count: filtered.length })}
          </p>
        </div>

        <div className="flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setView('grid')}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
              view === 'grid' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <FaList className="h-4 w-4" />
            {t('common.showList')}
          </button>
          <button
            type="button"
            onClick={() => setView('map')}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
              view === 'map' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <FaMap className="h-4 w-4" />
            {t('common.showMap')}
          </button>
        </div>
      </Reveal>

      <Reveal className="mt-6" delay={80}>
        <Filters filters={filters} onChange={handleChange} onReset={handleReset} />
      </Reveal>

      {filtered.length === 0 ? (
        <Reveal className="card mt-8 flex flex-col items-center justify-center px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-slate-400">
            <FaMagnifyingGlass className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-lg font-bold text-slate-900">{t('filters.noResults')}</h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">{t('filters.noResultsText')}</p>
          <button type="button" onClick={handleReset} className="btn-secondary mt-5">
            {t('filters.clear')}
          </button>
        </Reveal>
      ) : view === 'map' ? (
        <Reveal className="mt-6">
          <MapView
            listings={filtered}
            center={mapCenter}
            zoom={filters.district !== 'all' ? 13 : 11}
            height="600px"
          />
        </Reveal>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((listing, index) => (
            <Reveal key={listing.id} delay={Math.min((index % 4) * 80, 240)}>
              <PropertyCard listing={listing} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )
}
