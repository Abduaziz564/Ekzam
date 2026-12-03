import { useEffect } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { fallbackImages } from '../data/images'
import { formatPrice, localized } from '../utils/format'

function createPriceIcon(price) {
  return L.divIcon({
    className: 'price-marker',
    html: `<div style="background:#2563eb;color:#fff;padding:4px 9px;border-radius:9999px;font-size:12px;font-weight:700;white-space:nowrap;box-shadow:0 2px 8px rgba(15,23,42,.3);border:2px solid #fff;">$${Number(
      price || 0,
    ).toLocaleString('en-US')}</div>`,
    iconSize: [72, 28],
    iconAnchor: [36, 28],
    popupAnchor: [0, -28],
  })
}

function Recenter({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [center[0], center[1], zoom, map])
  return null
}

export default function MapView({
  listings = [],
  center = [41.2225, 69.2225],
  zoom = 12,
  height = '420px',
  className = '',
}) {
  const { t, i18n } = useTranslation()

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 ${className}`}
      style={{ height }}
    >
      <MapContainer center={center} zoom={zoom} scrollWheelZoom style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Recenter center={center} zoom={zoom} />

        {listings.map((listing) => (
          <Marker
            key={listing.id}
            position={[listing.lat, listing.lng]}
            icon={createPriceIcon(listing.price)}
          >
            <Popup>
              <div className="space-y-2">
                <img
                  src={listing.images?.[0] || fallbackImages[listing.type]}
                  alt={localized(listing.title, i18n.language)}
                  className="h-24 w-full rounded-lg object-cover"
                />
                <p className="text-sm font-semibold leading-snug text-slate-900">
                  {localized(listing.title, i18n.language)}
                </p>
                <p className="text-sm font-bold text-brand-600">{formatPrice(listing.price)}</p>
                <Link
                  to={`/listings/${listing.id}`}
                  className="block rounded-lg bg-brand-600 px-3 py-1.5 text-center text-xs font-semibold text-white hover:bg-brand-700"
                >
                  {t('common.view')}
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
