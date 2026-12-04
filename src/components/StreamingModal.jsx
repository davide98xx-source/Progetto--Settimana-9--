import { useEffect, useState } from 'react'
import * as streamingAvailability from 'streaming-availability'
import './CommentsModal.css'

const RAPID_API_KEY = import.meta.env.VITE_RAPID_API_KEY
const COUNTRY = 'it'

const TYPES = {
  subscription: 'abbonamento',
  rent: 'noleggio',
  buy: 'acquisto',
  free: 'gratis',
  addon: 'add-on',
}

const client = new streamingAvailability.Client(
  new streamingAvailability.Configuration({ apiKey: RAPID_API_KEY })
)

function StreamingModal({ movie, onClose }) {
  const storageKey = `streaming_${COUNTRY}_${movie.imdbID}`
  const [error, setError] = useState(false)

  const [options, setOptions] = useState(() => {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    if (options !== null) return

    const loadOptions = async () => {
      try {
        const show = await client.showsApi.getShow({
          id: movie.imdbID,
          country: COUNTRY,
        })
        const list = (show.streamingOptions?.[COUNTRY] ?? []).map((o) => ({
          service: o.service.name,
          type: o.type,
          link: o.link,
        }))
        localStorage.setItem(storageKey, JSON.stringify(list))
        setOptions(list)
      } catch (err) {
  console.error('Errore nel caricamento dello streaming:', err)
  if (err.response) {
    console.error('Status:', err.response.status)
    console.error('Dettaglio:', await err.response.text())
  }
  setError(true)
}}

    loadOptions()
  }, [options, movie.imdbID, storageKey])

  return (
    <div className="nf-modal__overlay" onClick={onClose}>
      <div className="nf-modal" onClick={(e) => e.stopPropagation()}>
        <button className="nf-modal__close" onClick={onClose}>
          X
        </button>

        <h2>Dove guardarlo</h2>
        <br />

        {error && (
          <p className="nf-modal__empty">Impossibile caricare i dati</p>
        )}
        {!error && options === null && (
          <p className="nf-modal__empty">Caricamento...</p>
        )}
        {options !== null && options.length === 0 && (
          <p className="nf-modal__empty">
            Non disponibile in streaming in Italia
          </p>
        )}
        {options !== null &&
          options.map((o, i) => (
            <p key={i} className="nf-modal__comment">
              <a
                className="nf-modal__link"
                href={o.link}
                target="_blank"
                rel="noreferrer"
              >
                {o.service}
              </a>{' '}
              ({TYPES[o.type] ?? o.type})
            </p>
          ))}
      </div>
    </div>
  )
}

export default StreamingModal