import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import { api, errorMessage } from '../api'
import type { SoporteAula, Ticket } from '../types/SoporteAulas'
import LocationCard from '../components/LocationCard'

export default function LocationDetailRoute() {
  const { id } = useParams()
  return <LocationDetailPage key={id} id={id || ''} />
}

function LocationDetailPage({ id }: { id: string }) {
  const [location, setLocation] = useState<SoporteAula | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [description, setDescription] = useState('')
  const [descriptionError, setDescriptionError] = useState('')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState<Ticket | null>(null)
  const [sending, setSending] = useState(false)
  const pending = useRef(false)

  useEffect(() => {
    const controller = new AbortController()
    api.get<SoporteAula>(`/locations/${encodeURIComponent(id)}`, { signal: controller.signal })
      .then(({ data }) => { if (!controller.signal.aborted) setLocation(data) })
      .catch((error: unknown) => { if (!controller.signal.aborted) setLoadError(errorMessage(error)) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [id, attempt])

  function retry() {
    setLoading(true)
    setLoadError('')
    setAttempt((value) => value + 1)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!location || pending.current) return
    setMessage('')
    setResult(null)
    const text = description.trim()
    if (text.length < 10 || text.length > 200) {
      setDescriptionError('Escribe entre 10 y 200 caracteres, sin contar espacios al inicio o al final.')
      return
    }
    setDescriptionError('')
    pending.current = true
    setSending(true)
    try {
      const { data } = await api.post<Ticket>(`/locations/${location.id}/tickets`, { description: text })
      setResult(data)
      setDescription('')
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        const code = error.response.data?.code
        if (code === 'LOCATION_CLOSED' || code === 'RESOURCE_CLOSED') {
          setMessage('El aula está cerrada y no admite nuevos tickets.')
          setLocation((current) => current ? { ...current, status: 'CLOSED' } : current)
        } else setMessage(errorMessage(error))
      } else setMessage(errorMessage(error))
    } finally {
      pending.current = false
      setSending(false)
    }
  }

  return (
    <div className="max-w-xl space-y-5">
      <Link to="/locations">Volver al listado</Link>
      <h1 className="text-2xl font-bold">Detalle del aula</h1>
      {loading && <p role="status">Cargando aula…</p>}
      {loadError && <div className="space-y-3"><p role="alert" className="text-red-700">{loadError}</p><button className="button" onClick={retry}>Reintentar</button></div>}
      {!loading && !loadError && location && (
        <>
          <LocationCard location={location} />
          {location.status?.toUpperCase() === 'CLOSED' && <p className="text-amber-800">Esta aula está cerrada. El servidor puede rechazar nuevos tickets.</p>}
          <form noValidate onSubmit={submit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-bold">Nuevo ticket de soporte</h2>
            <div className="space-y-2">
              <label htmlFor="description">Descripción del problema</label>
              <textarea id="description" className="input min-h-32" value={description} onChange={(event) => setDescription(event.target.value)} disabled={sending} required aria-invalid={Boolean(descriptionError)} aria-describedby="description-help description-error" />
              <p id="description-help" className="text-sm text-slate-600">Entre 10 y 200 caracteres. Longitud sin espacios exteriores: {description.trim().length}.</p>
              <p id="description-error" role={descriptionError ? 'alert' : undefined} className="text-red-700">{descriptionError}</p>
            </div>
            {message && <p role="alert" className="text-red-700">{message}</p>}
            {result && <div role="status" className="space-y-1 rounded bg-green-50 p-3 text-green-900"><p>Ticket #{result.id} registrado.</p><p className="break-words">{result.description}</p>{result.status && <p>Estado: {result.status}</p>}</div>}
            <button className="button" disabled={sending}>{sending ? 'Enviando…' : 'Enviar ticket'}</button>
          </form>
        </>
      )}
    </div>
  )
}
