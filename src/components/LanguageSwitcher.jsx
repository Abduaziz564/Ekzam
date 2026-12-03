import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'uz', label: 'UZ', title: "O'zbekcha" },
  { code: 'ru', label: 'RU', title: 'Русский' },
  { code: 'en', label: 'EN', title: 'English' },
]

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current = (i18n.resolvedLanguage || i18n.language || 'uz').split('-')[0]

  return (
    <div
      className="flex shrink-0 items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
      role="group"
      aria-label={t('common.language')}
    >
      {languages.map((lang) => {
        const isActive = current === lang.code
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => i18n.changeLanguage(lang.code)}
            aria-pressed={isActive}
            title={lang.title}
            className={`rounded-md px-1.5 py-1 text-xs font-bold transition sm:px-2 ${
              isActive
                ? 'bg-white text-brand-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
