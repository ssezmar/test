import React from 'react'

function getPeople(name, page = 1, options = {}) {
  return fetch(
    `https://rickandmortyapi.com/api/character?name=${name}&page=${page}`,
    options
  ).then((res) => res.json())
}

export default function App() {
  const [query, setQuery] = React.useState('')
  const [data, setData] = React.useState(null)
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    if (!query) {
      setData(null)
      return
    }
    setIsLoading(true)
    getPeople(query)
      .then((res) => setData(res.results || []))
      .finally(() => setIsLoading(false))
  }, [query])

  return (
    <div>
      <input
        type="text"
        placeholder="Search character..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {isLoading && <div>Loading...</div>}
      {data && (
        <ul>
          {data.map((person) => (
            <li key={person.id}>{person.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
