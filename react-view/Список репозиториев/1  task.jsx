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

export default function App() {
    const [repos, setRepos] = useState([]);

    useEffect(() => {
        getRepositories().then(setRepos);
    }, []);

    return (
        <div>
            {repos.map((repo, index) => (
                <div key={repo.url}>
                    {index + 1}{" "}
                    <a href={repo.url} target="_blank" rel="noopener noreferrer">
                        {repo.name}
                    </a>{" "}
                    - 🌟 {repo.stars} - 🍴 {repo.forks}
                </div>
            ))}
        </div>
    );
}
