import React, { useEffect, useState } from "react";

const SEARCH_ENDPOINT = 'https://api.github.com/search/repositories?q=react';

function getRepositories() {
    return fetch(SEARCH_ENDPOINT)
        .then((result) => result.json())
        .then((data) => data.items)
        .then((repos) =>
            repos.map(({ forks, full_name, stargazers_count, html_url }) => ({
                forks,
                name: full_name,
                stars: stargazers_count,
                url: html_url,
            }))
        );
}

function usePaginatedData(data, pageSize = 5) {
    const [visibleCount, setVisibleCount] = useState(pageSize);

    const showMore = () => setVisibleCount(prev => prev + pageSize);

    return {
        items: data.slice(0, visibleCount),
        hasMore: visibleCount < data.length,
        showMore
    };
}

export default function App() {
    const [repos, setRepos] = useState([]);
    const { items, hasMore, showMore } = usePaginatedData(repos);

    useEffect(() => {
        getRepositories().then(setRepos);
    }, []);

    return (
        <div>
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
        </div>
    );
}
