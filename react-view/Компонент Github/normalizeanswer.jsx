import React, { useState, useEffect, useMemo } from "react";

const userEndpoint = "https://api.github.com/users";

// debounce, вызывается один раз при инициализации
const debounce = (cb, ms) => {
  console.log("init debounce");
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => cb(...args), ms);
  };
};

// Кастомный хук
function useGithub(username) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!username) return;

    const controller = new AbortController();
    const { signal } = controller;

    setLoading(true);
    setError(null);

    fetch(`${userEndpoint}/${username}`, { signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Ошибка ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });

    // Отмена запроса при размонтировании или смене username
    return () => {
      controller.abort();
    };
  }, [username]);

  return { data, error, loading };
}

// UI-компоненты
const Loading = () => "Loading...";
const User = ({ info }) => <pre>{JSON.stringify(info, null, 2)}</pre>;
const ErrorMessage = ({ message }) => (
  <div style={{ color: "red" }}>{message}</div>
);

// App с контролируемым input
export default function App() {
  const [inputValue, setInputValue] = useState("defunkt");
  const [username, setUsername] = useState("defunkt");

  // debounce срабатывает только при изменении username
  const debouncedSetUsername = useMemo(
    () => debounce(setUsername, 500),
    []
  );

  const { data, error, loading } = useGithub(username);

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value); // мгновенное обновление UI
    debouncedSetUsername(value); // запрос только с задержкой
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <input
        value={inputValue}
        onChange={handleChange}
        placeholder="Введите username GitHub"
        style={{ padding: "8px", marginBottom: "12px", width: "300px" }}
      />
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {data && !loading && !error && <User info={data} />}
    </div>
  );
}
