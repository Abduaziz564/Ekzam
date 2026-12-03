import { useTranslation } from 'react-i18next'
import { FaCircleCheck, FaHouse } from 'react-icons/fa6'

export default function AuthShell({ children }) {
  const { t } = useTranslation()
  const points = [t('auth.point1'), t('auth.point2'), t('auth.point3')]

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="card animate-scale-in mx-auto grid max-w-5xl overflow-hidden lg:grid-cols-2">
        <div className="relative hidden flex-col justify-between bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 p-10 text-white lg:flex">
          <div className="absolute inset-0 opacity-10">
            <div className="animate-float absolute -right-16 -top-16 h-64 w-64 rounded-full border-[30px] border-white" />
            <div
              className="animate-float absolute -bottom-24 -left-10 h-72 w-72 rounded-full border-[40px] border-white"
              style={{ animationDelay: '1.5s' }}
            />
          </div>

          <div className="relative">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
                <FaHouse className="h-5 w-5" />
              </span>
              <span className="text-2xl font-extrabold">
                Uy<span className="text-brand-200">Oldi</span>
              </span>
            </div>
            <h2 className="mt-10 max-w-sm text-3xl font-extrabold leading-tight">
              {t('auth.loginSideTitle')}
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-50">
              {t('auth.loginSideText')}
            </p>
          </div>

          <ul className="relative mt-10 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm font-medium">
                <FaCircleCheck className="h-4 w-4 text-brand-200" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-10">{children}</div>
      </div>
    </div>
  )
}
