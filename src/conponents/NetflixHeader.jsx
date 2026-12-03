import { useState } from 'react'
import { FaBell, FaUser } from 'react-icons/fa'
import './NetflixHeader.css'

function NetflixHeader({ onSearch }) {
  const [query, setQuery] = useState('')
  const [tvShowSelected, setTvShowSelected] = useState(true)

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && query.trim() !== '') {
      onSearch(query.trim())
    }
  }

  return (
    <header className="nf-header">
      <div className="nf-header__left">
        <h1 className="nf-logo">NETFLIX</h1>
        <h2 className="nf-link">Home</h2>
        <h2
          className={`nf-link nf-link--clickable ${tvShowSelected ? 'nf-link--active' : ''}`}
          onClick={() => setTvShowSelected(true)}
        >
          TV Show
        </h2>
        <h2 className="nf-link">Movie</h2>
        <h2 className="nf-link">Recently Added</h2>
        <h2 className="nf-link">My List</h2>
      </div>

      <div className="nf-header__right">
        <input
          type="text"
          className="nf-search"
          placeholder="search and press enter"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <p className="nf-kids">KIDS</p>
        <FaBell className="nf-icon" />
        <FaUser className="nf-icon" />
      </div>
    </header>
  )
}

export default NetflixHeader