import type { ReactNode } from 'react'
import type { SoporteAula } from '../types/SoporteAulas'

export default function LocationCard({ location, children }: { location: SoporteAula; children?: ReactNode }) {
  return (
    <article className="space-y-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold">{location.name}</h2>
      <p>Edificio: {location.building}</p>
      <p>Piso: {location.floor}</p>
      <p>Estado: {location.status}</p>
      <p className="whitespace-pre-wrap break-words text-slate-600">{location.description}</p>
      {children}
    </article>
  )
}
