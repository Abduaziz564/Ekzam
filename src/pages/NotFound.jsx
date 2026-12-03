import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaHouse } from 'react-icons/fa6'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="container-page py-24">
      <div className="mx-auto max-w-md text-center">
        <p className="text-7xl font-extrabold text-brand-600">404</p>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">{t('common.notFound')}</h1>
        <p className="mt-2 text-sm text-slate-500">{t('filters.noResultsText')}</p>
        <Link to="/" className="btn-primary mt-6">
          <FaHouse className="h-4 w-4" />
          {t('nav.home')}
        </Link>
      </div>
    </div>
  )
}
