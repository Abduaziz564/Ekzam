import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  FaArrowRight,
  FaCircleCheck,
  FaMagnifyingGlass,
  FaMap,
  FaPhone,
  FaPlus,
  FaUserPlus,
} from 'react-icons/fa6'
import { useListings } from '../context/ListingsContext'
import { heroImage } from '../data/images'
import PropertyCard from '../components/PropertyCard'
import TypeIcon from '../components/TypeIcon'
import MapView from '../components/MapView'
import Reveal from '../components/Reveal'

const types = ['hovli', 'kvartira', 'dom', 'katej']

export default function Home() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { listings } = useListings()
  const [keyword, setKeyword] = useState('')
  const [type, setType] = useState('all')

  const approved = listings.filter((item) => item.status === 'approved')
  const featured = approved.slice(0, 6)
  const sergeli = approved.filter((item) => item.district === 'sergeli')

  const handleSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (keyword.trim()) params.set('keyword', keyword.trim())
    if (type !== 'all') params.set('type', type)
    navigate(`/listings?${params.toString()}`)
  }

  const stats = [
    { value: approved.length, label: t('home.statsListings') },
    { value: 8, label: t('home.statsDistricts') },
    { value: 4, label: t('home.statsTypes') },
  ]

  const steps = [
    { icon: FaUserPlus, title: t('home.step1'), text: t('home.step1Text') },
    { icon: FaPlus, title: t('home.step2'), text: t('home.step2Text') },
    { icon: FaPhone, title: t('home.step3'), text: t('home.step3Text') },
  ]

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-slate-900">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/70 to-slate-900/40" />

        <div className="container-page relative z-10 py-20 sm:py-28">
          <span
            className="chip animate-fade-up bg-white/10 text-brand-200 ring-1 ring-inset ring-white/20"
            style={{ animationDelay: '60ms' }}
          >
            <FaCircleCheck className="h-3.5 w-3.5" />
            {t('home.heroBadge')}
          </span>

          <h1
            className="animate-fade-up mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '140ms' }}
          >
            {t('home.heroTitle1')}{' '}
            <span className="text-brand-400">{t('home.heroTitle2')}</span>
          </h1>
          <p
            className="animate-fade-up mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
            style={{ animationDelay: '220ms' }}
          >
            {t('home.heroSubtitle')}
          </p>

          <form
            onSubmit={handleSearch}
            className="animate-fade-up mt-8 flex max-w-3xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row"
            style={{ animationDelay: '300ms' }}
          >
            <div className="relative flex-1">
              <FaMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder={t('home.searchPlaceholder')}
                className="w-full rounded-xl border-0 bg-transparent py-3 pl-11 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700 outline-none focus:border-brand-500 sm:w-44"
            >
              <option value="all">{t('types.all')}</option>
              {types.map((item) => (
                <option key={item} value={item}>
                  {t(`types.${item}`)}
                </option>
              ))}
            </select>
            <button type="submit" className="btn-primary !rounded-xl !px-6 !py-3">
              <FaMagnifyingGlass className="h-4 w-4" />
              {t('common.search')}
            </button>
          </form>

          <div
            className="animate-fade-up mt-6 flex flex-wrap items-center gap-2"
            style={{ animationDelay: '380ms' }}
          >
            {types.map((item) => (
              <Link
                key={item}
                to={`/listings?type=${item}`}
                className="chip bg-white/10 text-white ring-1 ring-inset ring-white/20 backdrop-blur transition hover:bg-white/20"
              >
                <TypeIcon type={item} className="h-3.5 w-3.5" />
                {t(`types.${item}`)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page">
        <div
          className="card animate-fade-up relative z-10 -mt-8 grid grid-cols-3 divide-x divide-slate-100 py-5 sm:-mt-10"
          style={{ animationDelay: '460ms' }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 text-center">
              <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{stat.value}+</p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <section className="mt-16">
          <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t('home.popular')}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{t('home.popularSub')}</p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {types.map((item, index) => {
              const count = approved.filter((listing) => listing.type === item).length
              return (
                <Reveal key={item} delay={index * 80}>
                  <Link
                    to={`/listings?type=${item}`}
                    className="card group flex h-full items-center gap-4 p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition duration-300 group-hover:bg-brand-600 group-hover:text-white">
                      <TypeIcon type={item} className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{t(`types.${item}`)}</p>
                      <p className="text-sm text-slate-500">
                        {count} {t('common.results')}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </section>

        <section className="mt-16">
          <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t('home.featured')}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{t('home.featuredSub')}</p>
            </div>
            <Link to="/listings" className="btn-secondary group">
              {t('home.viewAll')}
              <FaArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((listing, index) => (
              <Reveal key={listing.id} delay={(index % 3) * 90}>
                <PropertyCard listing={listing} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t('home.mapTitle')}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{t('home.mapSub')}</p>
            </div>
            <Link to="/listings?district=sergeli" className="btn-secondary">
              <FaMap className="h-4 w-4" />
              {t('common.showMap')}
            </Link>
          </Reveal>
          <Reveal>
            <MapView listings={sergeli} center={[41.2225, 69.2225]} zoom={13} height="440px" />
          </Reveal>
        </section>

        <section className="mt-16">
          <Reveal className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t('home.how')}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{t('home.howSub')}</p>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <div className="card relative h-full p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="absolute right-5 top-5 text-4xl font-extrabold text-slate-100">
                    {index + 1}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 to-brand-500 px-6 py-10 sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                {t('home.ctaTitle')}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-brand-50 sm:text-base">{t('home.ctaText')}</p>
            </div>
            <Link
              to="/add"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-md"
            >
              <FaPlus className="h-4 w-4" />
              {t('home.ctaBtn')}
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
