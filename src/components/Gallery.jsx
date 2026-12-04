import { useEffect, useState } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import CommentsModal from './CommentsModal'
import StreamingModal from './StreamingModal'
import './Gallery.css'

const OMDB_KEY = import.meta.env.VITE_OMDB_KEY

function Gallery({
  title,
  query,
  type = 'series',
  movies,
  favorites = [],
  onToggleFavorite,
}) {
  const storageKey = `gallery_${type}_${query}`
  const [notFound, setNotFound] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [streamingMovie, setStreamingMovie] = useState(null)

  const [items, setItems] = useState(() => {
    if (movies) return []
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : []
  })

  const list = movies ?? items

  useEffect(() => {
    if (movies || items.length > 0) return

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
  }, [movies, items.length, query, storageKey, type])

  return (
    <section className="nf-gallery">
      <h3 className="nf-gallery__title">{title}</h3>
      {notFound && <p className="nf-gallery__empty">Nessun risultato</p>}
      {movies && movies.length === 0 && (
        <p className="nf-gallery__empty">
          Non hai ancora aggiunto nessun preferito
        </p>
      )}

      <div className="nf-gallery__row">
        {list.map((item) => {
          const isFavorite = favorites.some((f) => f.imdbID === item.imdbID)

          return (
            <div key={item.imdbID} className="nf-item">
              <div className="nf-card" onClick={() => setSelectedMovie(item)}>
                <img src={item.Poster} alt={item.Title} title={item.Title} />
              </div>
              <div className="nf-actions">
                <button
                  className="nf-fav"
                  onClick={() => onToggleFavorite(item)}
                  title={
                    isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'
                  }
                >
                  {isFavorite ? <FaHeart /> : <FaRegHeart />}
                </button>
                <button
                  className="nf-watch"
                  onClick={() => setStreamingMovie(item)}
                >
                  Guarda
                </button>
              </div>
            </div>
          )
        })}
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