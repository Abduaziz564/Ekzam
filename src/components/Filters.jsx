import { useTranslation } from 'react-i18next'
import { FaMagnifyingGlass, FaSliders } from 'react-icons/fa6'

const types = ['hovli', 'kvartira', 'dom', 'katej']
const districts = [
  'sergeli',
  'chilonzor',
  'yunusobod',
  'mirzo-ulugbek',
  'yakkasaroy',
  'olmazor',
  'bektemir',
  'uchtepa',
]

export default function Filters({ filters, onChange, onReset }) {
  const { t } = useTranslation()

  return (
    <div className="card p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <FaSliders className="h-4 w-4 text-brand-600" />
          {t('common.filter')}
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-brand-600 hover:underline"
        >
          {t('filters.clear')}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label className="label" htmlFor="filter-keyword">
            {t('filters.keyword')}
          </label>
          <div className="relative">
            <FaMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="filter-keyword"
              type="text"
              className="input pl-9"
              placeholder={t('filters.keywordPlaceholder')}
              value={filters.keyword}
              onChange={(event) => onChange('keyword', event.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="filter-type">
            {t('filters.type')}
          </label>
          <select
            id="filter-type"
            className="input"
            value={filters.type}
            onChange={(event) => onChange('type', event.target.value)}
          >
            <option value="all">{t('types.all')}</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {t(`types.${type}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="filter-district">
            {t('filters.district')}
          </label>
          <select
            id="filter-district"
            className="input"
            value={filters.district}
            onChange={(event) => onChange('district', event.target.value)}
          >
            <option value="all">{t('districts.all')}</option>
            {districts.map((district) => (
              <option key={district} value={district}>
                {t(`districts.${district}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="filter-min">
            {t('filters.minPrice')}
          </label>
          <input
            id="filter-min"
            type="number"
            min="0"
            className="input"
            placeholder="0"
            value={filters.minPrice}
            onChange={(event) => onChange('minPrice', event.target.value)}
          />
        </div>

        <div>
          <label className="label" htmlFor="filter-max">
            {t('filters.maxPrice')}
          </label>
          <input
            id="filter-max"
            type="number"
            min="0"
            className="input"
            placeholder="500000"
            value={filters.maxPrice}
            onChange={(event) => onChange('maxPrice', event.target.value)}
          />
        </div>

        <div>
          <label className="label" htmlFor="filter-rooms">
            {t('filters.rooms')}
          </label>
          <select
            id="filter-rooms"
            className="input"
            value={filters.rooms}
            onChange={(event) => onChange('rooms', event.target.value)}
          >
            <option value="all">{t('filters.anyRooms')}</option>
            {[1, 2, 3, 4, 5, 6].map((room) => (
              <option key={room} value={room}>
                {room}+
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="filter-sort">
            {t('filters.sort')}
          </label>
          <select
            id="filter-sort"
            className="input"
            value={filters.sort}
            onChange={(event) => onChange('sort', event.target.value)}
          >
            <option value="newest">{t('filters.newest')}</option>
            <option value="priceAsc">{t('filters.priceAsc')}</option>
            <option value="priceDesc">{t('filters.priceDesc')}</option>
          </select>
        </div>
      </div>
    </div>
  )
}
