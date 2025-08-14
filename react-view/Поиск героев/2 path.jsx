import React from 'react'

function getPeople(name, page = 1, options = {}) {
  return fetch(
    `https://rickandmortyapi.com/api/character?name=${name}&page=${page}`,
    options
  ).then((res) => res.json())
}

const debounce = (callback, delay) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      timeoutId = null
      callback(...args)
    }, delay)
  }
}

export default function App() {
  const [search, setSearch] = React.useState('')
  const [debouncedSearch, setDebouncedSearch] = React.useState('')
  const [data, setData] = React.useState(null)
  const [isLoading, setIsLoading] = React.useState(false)

  // создаём стабилизированный debounce
  const debouncedSetSearch = React.useMemo(
    () => debounce(setDebouncedSearch, 500),
    []
  )

  React.useEffect(() => {
    if (!debouncedSearch) {
      setData(null)
      return
    }
    setIsLoading(true)
    getPeople(debouncedSearch)
      .then((res) => setData(res.results || []))
      .finally(() => setIsLoading(false))
  }, [debouncedSearch])

  return (
    <div>
      <input
        type="text"
        placeholder="Search character..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          debouncedSetSearch(e.target.value)
        }}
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
