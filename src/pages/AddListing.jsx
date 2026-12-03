import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaArrowLeft, FaCircleInfo, FaPlus } from 'react-icons/fa6'
import { useAuth } from '../context/AuthContext'
import { useListings } from '../context/ListingsContext'
import { districtCenters, fallbackImages } from '../data/images'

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

export default function AddListing() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { addListing } = useListings()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    type: 'hovli',
    price: '',
    area: '',
    rooms: '2',
    floor: '',
    totalFloors: '',
    district: 'sergeli',
    address: '',
    lat: String(districtCenters.sergeli[0]),
    lng: String(districtCenters.sergeli[1]),
    imageUrls: '',
    phone: user?.phone || '',
  })
  const [error, setError] = useState('')

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleDistrict = (value) => {
    const center = districtCenters[value]
    setForm((prev) => ({
      ...prev,
      district: value,
      lat: center ? String(center[0]) : prev.lat,
      lng: center ? String(center[1]) : prev.lng,
    }))
  }

  const previewImages = form.imageUrls
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 4)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (
      !form.title.trim() ||
      !form.price ||
      !form.area ||
      !form.address.trim() ||
      !form.phone.trim()
    ) {
      setError(t('auth.fillAll'))
      return
    }

    const images = form.imageUrls
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)

    addListing({
      title: form.title.trim(),
      description: form.description.trim(),
      type: form.type,
      price: Number(form.price),
      area: Number(form.area),
      rooms: Number(form.rooms),
      floor: form.floor ? Number(form.floor) : null,
      totalFloors: form.totalFloors ? Number(form.totalFloors) : null,
      district: form.district,
      address: form.address.trim(),
      lat: Number(form.lat),
      lng: Number(form.lng),
      images: images.length > 0 ? images : [fallbackImages[form.type]],
      phone: form.phone.trim(),
      sellerName: user?.name || '',
      userId: user?.id || '',
    })

    navigate('/dashboard', { state: { created: true } })
  }

  return (
    <div className="container-page py-8 sm:py-10">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-brand-600"
      >
        <FaArrowLeft className="h-4 w-4" />
        {t('dashboard.myListings')}
      </Link>

      <div className="mt-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{t('add.title')}</h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-500">{t('add.subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 max-w-4xl space-y-6">
        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-bold text-slate-900">{t('add.sectionMain')}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="add-title" className="label">
                {t('add.name')} <span className="text-red-500">*</span>
              </label>
              <input
                id="add-title"
                type="text"
                className="input"
                placeholder={t('add.namePh')}
                value={form.title}
                onChange={(event) => update('title', event.target.value)}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="add-description" className="label">
                {t('add.desc')}
              </label>
              <textarea
                id="add-description"
                rows={4}
                className="input resize-none"
                placeholder={t('add.descPh')}
                value={form.description}
                onChange={(event) => update('description', event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="add-type" className="label">
                {t('add.type')}
              </label>
              <select
                id="add-type"
                className="input"
                value={form.type}
                onChange={(event) => update('type', event.target.value)}
              >
                {types.map((type) => (
                  <option key={type} value={type}>
                    {t(`types.${type}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="add-price" className="label">
                {t('add.price')} <span className="text-red-500">*</span>
              </label>
              <input
                id="add-price"
                type="number"
                min="0"
                className="input"
                placeholder="80000"
                value={form.price}
                onChange={(event) => update('price', event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="add-area" className="label">
                {t('add.area')} <span className="text-red-500">*</span>
              </label>
              <input
                id="add-area"
                type="number"
                min="0"
                className="input"
                placeholder="120"
                value={form.area}
                onChange={(event) => update('area', event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="add-rooms" className="label">
                {t('add.rooms')}
              </label>
              <select
                id="add-rooms"
                className="input"
                value={form.rooms}
                onChange={(event) => update('rooms', event.target.value)}
              >
                {[1, 2, 3, 4, 5, 6, 7].map((room) => (
                  <option key={room} value={room}>
                    {room}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="add-floor" className="label">
                {t('add.floor')}
              </label>
              <input
                id="add-floor"
                type="number"
                min="0"
                className="input"
                placeholder="3"
                value={form.floor}
                onChange={(event) => update('floor', event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="add-total-floors" className="label">
                {t('add.totalFloors')}
              </label>
              <input
                id="add-total-floors"
                type="number"
                min="0"
                className="input"
                placeholder="9"
                value={form.totalFloors}
                onChange={(event) => update('totalFloors', event.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-bold text-slate-900">{t('add.sectionLocation')}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="add-district" className="label">
                {t('add.district')}
              </label>
              <select
                id="add-district"
                className="input"
                value={form.district}
                onChange={(event) => handleDistrict(event.target.value)}
              >
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {t(`districts.${district}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="add-address" className="label">
                {t('add.address')} <span className="text-red-500">*</span>
              </label>
              <input
                id="add-address"
                type="text"
                className="input"
                placeholder={t('add.addressPh')}
                value={form.address}
                onChange={(event) => update('address', event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="add-lat" className="label">
                {t('add.lat')}
              </label>
              <input
                id="add-lat"
                type="number"
                step="any"
                className="input"
                value={form.lat}
                onChange={(event) => update('lat', event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="add-lng" className="label">
                {t('add.lng')}
              </label>
              <input
                id="add-lng"
                type="number"
                step="any"
                className="input"
                value={form.lng}
                onChange={(event) => update('lng', event.target.value)}
              />
            </div>

            <p className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-500 sm:col-span-2">
              <FaCircleInfo className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              {t('add.coordsHint')}
            </p>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-bold text-slate-900">{t('add.sectionMedia')}</h2>
          <div className="mt-4">
            <label htmlFor="add-images" className="label">
              {t('add.imageUrls')}
            </label>
            <textarea
              id="add-images"
              rows={3}
              className="input resize-none"
              placeholder={t('add.imageUrlsPh')}
              value={form.imageUrls}
              onChange={(event) => update('imageUrls', event.target.value)}
            />
            {previewImages.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {previewImages.map((image) => (
                  <img
                    key={image}
                    src={image}
                    alt=""
                    className="h-24 w-full rounded-xl border border-slate-200 object-cover"
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-bold text-slate-900">{t('add.sectionContact')}</h2>
          <div className="mt-4 max-w-sm">
            <label htmlFor="add-phone" className="label">
              {t('add.phone')} <span className="text-red-500">*</span>
            </label>
            <input
              id="add-phone"
              type="tel"
              className="input"
              placeholder={t('add.phonePh')}
              value={form.phone}
              onChange={(event) => update('phone', event.target.value)}
            />
          </div>
        </section>

        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn-primary">
            <FaPlus className="h-4 w-4" />
            {t('add.submit')}
          </button>
          <Link to="/dashboard" className="btn-secondary">
            {t('common.cancel')}
          </Link>
        </div>
      </form>
    </div>
  )
}
