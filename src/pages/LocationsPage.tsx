import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, errorMessage } from '../api'
import type { SoporteAulaPage } from '../types/SoporteAulas'
import LocationCard from '../components/LocationCard'
import Pagination from '../components/Pagination'

export default function LocationsPage() {
  const [page, setPage] = useState(1)
  const [result, setResult] = useState<SoporteAulaPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    api.get<SoporteAulaPage>('/locations', { params: { page, size: 5 }, signal: controller.signal })
      .then(({ data }) => { if (!controller.signal.aborted) setResult(data) })
      .catch((err: unknown) => { if (!controller.signal.aborted) setError(errorMessage(err)) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [page, attempt])

  function changePage(next: number) {
    setLoading(true)
    setError('')
    setPage(next)
  }

  function retry() {
    setLoading(true)
    setError('')
    setAttempt(attempt + 1)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Aulas disponibles</h1>
      {loading && <p role="status">Cargando aulas…</p>}
      {error && <div className="space-y-3"><p role="alert" className="text-red-700">{error}</p><button className="button" onClick={retry}>Reintentar</button></div>}
      {!loading && !error && result && (
        <>
          {result.items.length === 0 ? <p>No hay aulas para mostrar.</p> : (
            <div className="grid gap-4 sm:grid-cols-2">
              {result.items.map((location) => (
                <LocationCard key={location.id} location={location}>
                  <Link to={`/locations/${location.id}`} aria-label={`Ver detalle de ${location.name}`}>Ver detalle</Link>
                </LocationCard>
              ))}
            </div>
          )}
        </>
      )}
      {result && !error && <Pagination page={page} totalPages={result.totalPages} loading={loading} onChange={changePage} />}
    </div>
  )
}
