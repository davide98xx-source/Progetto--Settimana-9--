import { useEffect, useState } from 'react'
import CommentsModal from './CommentsModal'
import StreamingModal from './StreamingModal'
import './Gallery.css'

const OMDB_KEY = '3725b51b'

function Gallery({ title, query, type = 'series' }) {
  const storageKey = `gallery_${type}_${query}`
  const [notFound, setNotFound] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [streamingMovie, setStreamingMovie] = useState(null)

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (items.length > 0) return

    const loadGallery = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${OMDB_KEY}&s=${encodeURIComponent(query)}&type=${type}`
        )
        const data = await res.json()
        const withPoster =
          data.Response === 'True'
            ? data.Search.filter((item) => item.Poster !== 'N/A')
            : []

        if (withPoster.length > 0) {
          localStorage.setItem(storageKey, JSON.stringify(withPoster))
          setItems(withPoster)
        } else {
          setNotFound(true)
        }
      } catch (error) {
        console.error('Errore nel caricamento della galleria:', error)
      }
    }

    loadGallery()
  }, [items.length, query, storageKey, type])

  return (
    <section className="nf-gallery">
      <h3 className="nf-gallery__title">{title}</h3>
      {notFound && <p className="nf-gallery__empty">Nessun risultato</p>}
      <div className="nf-gallery__row">
        {items.map((item) => (
          <div key={item.imdbID} className="nf-item">
            <div className="nf-card" onClick={() => setSelectedMovie(item)}>
              <img src={item.Poster} alt={item.Title} title={item.Title} />
            </div>
            <button
              className="nf-watch"
              onClick={() => setStreamingMovie(item)}
            >
              Guarda
            </button>
          </div>
        ))}
      </div>
      {selectedMovie && (
        <CommentsModal
          key={selectedMovie.imdbID}
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
      {streamingMovie && (
        <StreamingModal
          key={streamingMovie.imdbID}
          movie={streamingMovie}
          onClose={() => setStreamingMovie(null)}
        />
      )}
    </section>
  )
}

export default Gallery