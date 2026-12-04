import { useState } from 'react'
import { FaBell, FaUser } from 'react-icons/fa'
import logo from '../assets/netflix-logo.png'
import './NetflixHeader.css'

function NetflixHeader({ onSearch, selected, onSelect }) {
  const [query, setQuery] = useState('')

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch(query.trim())
    }
  }

  return (
    <header className="nf-header">
      <div className="nf-header__left">
        <img className="nf-logo nf-clickable" src={logo} alt="Netflix" />
        <h2 className="nf-link nf-link--clickable">Home</h2>
        <h2
          className={`nf-link nf-link--clickable ${selected === 'TV Show' ? 'nf-link--active' : ''}`}
          onClick={() => onSelect('TV Show')}
        >
          TV Show
        </h2>
        <h2
          className={`nf-link nf-link--clickable ${selected === 'Movie' ? 'nf-link--active' : ''}`}
          onClick={() => onSelect('Movie')}
        >
          Movie
        </h2>
        <h2 className="nf-link nf-link--clickable">Recently Added</h2>
        <h2
          className={`nf-link nf-link--clickable ${selected === 'My List' ? 'nf-link--active' : ''}`}
          onClick={() => onSelect('My List')}
        >
          My List
        </h2>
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
        <p className="nf-kids nf-clickable">KIDS</p>
        <FaBell className="nf-icon nf-clickable" />
        <FaUser className="nf-icon nf-clickable" />
      </div>
    </header>
  )
}

export default NetflixHeader