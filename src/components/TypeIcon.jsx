import { FaHouse, FaBuilding, FaHotel, FaWarehouse } from 'react-icons/fa6'

const icons = {
  hovli: FaHouse,
  kvartira: FaBuilding,
  dom: FaHotel,
  katej: FaWarehouse,
}

export default function TypeIcon({ type, className = 'h-4 w-4' }) {
  const Icon = icons[type] || FaHouse
  return <Icon className={className} />
}
