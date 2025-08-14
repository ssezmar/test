import React, { useEffect, useState, useMemo } from "react";

const BASE_ENDPOINT = 'https://api.github.com/search/repositories?q=';

function getRepositories(query) {
    return fetch(`${BASE_ENDPOINT}${encodeURIComponent(query)}`)
        .then((result) => result.json())
        .then((data) => data.items || [])
        .then((repos) =>
            repos.map(({ forks, full_name, stargazers_count, html_url }) => ({
                forks,
                name: full_name,
                stars: stargazers_count,
                url: html_url,
            }))
        );
}

function debounce(fn, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

function usePaginatedData(data, pageSize = 5) {
    const [visibleCount, setVisibleCount] = useState(pageSize);
    const showMore = () => setVisibleCount(prev => prev + pageSize);
    const reset = () => setVisibleCount(pageSize);

    return {
        items: data.slice(0, visibleCount),
        hasMore: visibleCount < data.length,
        showMore,
        reset
    };
}

export default function App() {
    const [query, setQuery] = useState("react");
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(false);
    const { items, hasMore, showMore, reset } = usePaginatedData(repos);

    const debouncedSearch = useMemo(
        () => debounce((searchTerm) => {
            setLoading(true);
            getRepositories(searchTerm).then(data => {
                setRepos(data);
                reset();
                setLoading(false);
            });
        }, 1000),
        []
    );

    useEffect(() => {
        debouncedSearch(query);
    }, [query, debouncedSearch]);

    return (
        <div>
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Введите название репозитория"
            />
            {loading ? (
                <div>Загрузка...</div>
            ) : (
                <>
                    {items.map((repo, index) => (
                        <div key={repo.url}>
                            {index + 1}{" "}
                            <a href={repo.url} target="_blank" rel="noopener noreferrer">
                                {repo.name}
                            </a>{" "}
                            - 🌟 {repo.stars} - 🍴 {repo.forks}
                        </div>
                    ))}
                    {hasMore && <button onClick={showMore}>Показать еще</button>}
                </>
            )}
        </div>
    );
}
