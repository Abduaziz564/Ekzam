export function localized(value, lang) {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[lang] || value.uz || value.en || value.ru || ''
}

export function formatPrice(value) {
  return `$${Number(value || 0).toLocaleString('en-US')}`
}

export function formatDate(iso, lang) {
  if (!iso) return ''
  const locales = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-GB' }
  try {
    return new Date(iso).toLocaleDateString(locales[lang] || 'en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}
