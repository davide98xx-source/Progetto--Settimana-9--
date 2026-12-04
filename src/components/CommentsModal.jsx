import { useState } from 'react'
import './CommentsModal.css'

function CommentsModal({ movie, onClose }) {
  const storageKey = `comments_${movie.imdbID}`

  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : []
  })
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')

  const handleSubmit = () => {
    if (rating === 0 || text.trim() === '') return

    const updated = [...comments, { rating, text: text.trim() }]
    setComments(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
    setRating(0)
    setText('')
  }

  const handleDelete = (index) => {
    const updated = comments.filter((_, i) => i !== index)
    setComments(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
  }

  return (
    <div className="nf-modal__overlay" onClick={onClose}>
      <div className="nf-modal" onClick={(e) => e.stopPropagation()}>
        <button className="nf-modal__close" onClick={onClose}>
          X
        </button>

        <h2>Recensioni</h2>
        <p className="nf-modal__movie">{movie.Title}</p>

        {comments.length === 0 && (
          <p className="nf-modal__empty">Nessun commento</p>
        )}
        {comments.map((c, i) => (
          <div key={i} className="nf-modal__comment">
            <span className="nf-modal__comment-text">
              <strong>{c.rating}</strong>: {c.text}
            </span>
            <button
              className="nf-modal__delete"
              onClick={() => handleDelete(i)}
            >
              Elimina
            </button>
          </div>
        ))}

        <h3 className="nf-modal__subtitle">Add a comment</h3>

        <div className="nf-modal__ratings">
          {[1, 2, 3, 4, 5].map((n) => (
            <p key={n} className="nf-modal__rating">
              {n}
              <input
                type="checkbox"
                checked={rating === n}
                onChange={() => setRating(rating === n ? 0 : n)}
              />
            </p>
          ))}
        </div>

        <input
          type="text"
          className="nf-modal__input"
          placeholder="Recensione"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="nf-modal__send" onClick={handleSubmit}>
          Invia
        </button>
      </div>
    </div>
  )
}

export default CommentsModal