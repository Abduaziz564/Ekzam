import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaEnvelope, FaHouse, FaLocationDot, FaPhone } from 'react-icons/fa6'

const types = ['hovli', 'kvartira', 'dom', 'katej']

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
              <FaHouse className="h-4 w-4" />
            </span>
            <span className="text-xl font-extrabold text-slate-900">
              Uy<span className="text-brand-600">Oldi</span>
            </span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">{t('footer.tagline')}</p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
            {t('footer.quick')}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-500">
            <li>
              <Link to="/" className="hover:text-brand-600">
                {t('nav.home')}
              </Link>
            </li>
            <li>
              <Link to="/listings" className="hover:text-brand-600">
                {t('nav.listings')}
              </Link>
            </li>
            <li>
              <Link to="/add" className="hover:text-brand-600">
                {t('nav.add')}
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-brand-600">
                {t('nav.dashboard')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
            {t('footer.categories')}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-500">
            {types.map((type) => (
              <li key={type}>
                <Link to={`/listings?type=${type}`} className="hover:text-brand-600">
                  {t(`types.${type}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
            {t('footer.contact')}
          </h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-500">
            <li className="flex items-start gap-2">
              <FaLocationDot className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              {t('footer.address')}
            </li>
            <li className="flex items-center gap-2">
              <FaPhone className="h-4 w-4 shrink-0 text-brand-500" />
              <a href="tel:+998901234567" className="hover:text-brand-600">
                +998 90 123 45 67
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="h-4 w-4 shrink-0 text-brand-500" />
              <a href="mailto:info@uyoldi.uz" className="hover:text-brand-600">
                info@uyoldi.uz
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 py-5">
        <div className="container-page flex flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} UyOldi. {t('footer.rights')}
          </p>
          <p>{t('footer.address')}</p>
        </div>
      </div>
    </footer>
  )
}
