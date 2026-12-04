import { useState } from 'react'
import { IoGridSharp } from 'react-icons/io5'
import { RiGridFill } from 'react-icons/ri'
import NetflixHeader from './components/NetflixHeader'
import Gallery from './components/Gallery'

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
        />
      )}
      {current &&
        current.list.map((g) => (
          <Gallery
            key={`${current.type}-${g.query}`}
            title={g.title}
            query={g.query}
            type={current.type}
          />
        ))}
    </>
  )
}

export default App