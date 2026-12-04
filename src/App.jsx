import { useState } from 'react'
import { IoGridSharp } from 'react-icons/io5'
import { RiGridFill } from 'react-icons/ri'
import NetflixHeader from './components/NetflixHeader'
import Gallery from './components/Gallery'
import Footer from './components/Footer'

const GALLERIES = {
  'TV Show': {
    type: 'series',
    list: [
      { title: 'Marvel', query: 'Marvel' },
      { title: 'Star Wars', query: 'Star Wars' },
      { title: 'Batman', query: 'Batman' },
    ],
  },
  Movie: {
    type: 'movie',
    list: [
      { title: 'Harry Potter', query: 'Harry Potter' },
      { title: 'Avengers', query: 'Avengers' },
      { title: 'Jurassic', query: 'Jurassic' },
    ],
  },
}

function App() {
  const [selected, setSelected] = useState('TV Show')
  const [searchQuery, setSearchQuery] = useState('')

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  const toggleFavorite = (movie) => {
    const exists = favorites.some((f) => f.imdbID === movie.imdbID)
    const updated = exists
      ? favorites.filter((f) => f.imdbID !== movie.imdbID)
      : [...favorites, movie]
    setFavorites(updated)
    localStorage.setItem('favorites', JSON.stringify(updated))
  }

  const current = GALLERIES[selected]

  return (
    <>
      <NetflixHeader
        onSearch={setSearchQuery}
        selected={selected}
        onSelect={setSelected}
      />

      {selected && (
        <div className="nf-subheader">
          <div className="nf-subheader__left">
            <h1 className="nf-title">{selected}</h1>
            <select className="nf-select">
              <option>Generi</option>
              <option>Comedy</option>
              <option>Drama</option>
              <option>Thrillers</option>
            </select>
          </div>
          <div className="nf-subheader__right">
            <IoGridSharp className="nf-icon" />
            <RiGridFill className="nf-icon" />
          </div>
        </div>
      )}

      {current && searchQuery && (
        <Gallery
          key={`${current.type}-${searchQuery}`}
          title={`Risultati per "${searchQuery}"`}
          query={searchQuery}
          type={current.type}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {current &&
        current.list.map((g) => (
          <Gallery
            key={`${current.type}-${g.query}`}
            title={g.title}
            query={g.query}
            type={current.type}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        ))}

      {selected === 'My List' && (
        <Gallery
          title="I tuoi preferiti"
          movies={favorites}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      )}

      <Footer />
    </>
  )
}

export default App