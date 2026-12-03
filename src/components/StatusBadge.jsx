import { useTranslation } from 'react-i18next'

const styles = {
  pending: 'bg-amber-50 text-amber-700',
  approved: 'bg-emerald-50 text-emerald-700',
  rejected: 'bg-red-50 text-red-600',
  sold: 'bg-slate-100 text-slate-600',
}

export default function StatusBadge({ status }) {
  const { t } = useTranslation()
  return <span className={`chip ${styles[status] || styles.pending}`}>{t(`status.${status}`)}</span>
}
