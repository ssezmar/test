import { useState, useEffect, useRef } from 'react';

const cache = {};

const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  useEffect(() => {
    if (!url) return;

    // Если есть кеш — сразу возвращаем данные
    if (cache[url]) {
      setData(cache[url]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    const timer = options.timeout
      ? setTimeout(() => controller.abort(), options.timeout)
      : null;

    fetch(url, { signal: controller.signal, ...options })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        cache[url] = json; // сохраняем в кеш
        setData(json);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err);
      })
      .finally(() => setLoading(false))
      .finally(() => timer && clearTimeout(timer));

    return () => {
      controller.abort(); // отменяем запрос при размонтировании
    };
  }, [url, JSON.stringify(options)]);

  return [data, loading, error];
};

export default useFetch;


//USAGE
import React, { useState } from 'react';
import useFetch from './useFetch';

const App = () => {
  const [user, setUser] = useState('defunkt');
  const [data, loading, error] = useFetch(`https://api.github.com/users/${user}`, {
    timeout: 5000,
  });

  return (
    <div>
      <input value={user} onChange={(e) => setUser(e.target.value)} />
      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>Ошибка: {error.message}</p>}
      {data && (
        <pre>{JSON.stringify({ login: data.login, id: data.id, url: data.html_url }, null, 2)}</pre>
      )}
    </div>
  );
};

export default App;

