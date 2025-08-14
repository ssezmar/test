import React from 'react'

function getPeople(name, page = 1, options = {}) {
  return fetch(
    `https://rickandmortyapi.com/api/character?name=${name}&page=${page}`,
    options
  ).then((res) => res.json())
}

const usePeopleQuery = (search) => {
  const [page, setPage] = React.useState(1)
  const [data, setData] = React.useState([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState(null)
  const [hasNextPage, setHasNextPage] = React.useState(false)

  React.useEffect(() => {
    if (!search) {
      setData([])
      setPage(1)
      return
    }
    setIsLoading(true)
    setError(null)
    getPeople(search, page)
      .then((res) => {
        if (page === 1) {
          setData(res.results || [])
        } else {
          setData((prev) => [...prev, ...(res.results || [])])
        }
        setHasNextPage(Boolean(res.info?.next))
      })
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false))
  }, [search, page])

  const fetchMore = () => {
    if (hasNextPage) {
      setPage((p) => p + 1)
    }
  }

  return { data, isLoading, error, fetchMore, hasNextPage }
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

  const debouncedSetSearch = React.useMemo(
    () => debounce(setDebouncedSearch, 500),
    []
  )

  const { data, isLoading, error, fetchMore, hasNextPage } =
    usePeopleQuery(debouncedSearch)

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
      {error && <div style={{ color: 'red' }}>{error.message}</div>}
      {data.length > 0 && (
        <ul>
          {data.map((person) => (
            <li key={person.id}>{person.name}</li>
          ))}
        </ul>
      )}
      {hasNextPage && (
        <button onClick={fetchMore} disabled={isLoading}>
          Load more
        </button>
      )}
    </div>
  )
}
