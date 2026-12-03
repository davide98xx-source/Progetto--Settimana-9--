import NetflixHeader from './components/NetflixHeader'

const OMDB_KEY = '3725b51b'

function App() {
  const handleSearch = async (query) => {
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${OMDB_KEY}&s=${encodeURIComponent(query)}`
      )
      const data = await res.json()
      console.log(data)
    } catch (error) {
      console.error('Errore nella ricerca:', error)
    }
  }

  return (
    <>
      <NetflixHeader onSearch={handleSearch} />
    </>
  )
}

export default App