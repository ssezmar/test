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

    const controller = new AbortController()
    const { signal } = controller

    setIsLoading(true)
    setError(null)
    getPeople(search, page, { signal })
      .then((res) => {
        if (page === 1) {
          setData(res.results || [])
        } else {
          setData((prev) => [...prev, ...(res.results || [])])
        }
        setHasNextPage(Boolean(res.info?.next))
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err)
        }
      })
      .finally(() => setIsLoading(false))

    return () => controller.abort()
  }, [search, page])

  const fetchMore = () => {
    if (hasNextPage) {
      setPage((p) => p + 1)
    }
  }

  return { data, isLoading, error, fetchMore, hasNextPage }
}
