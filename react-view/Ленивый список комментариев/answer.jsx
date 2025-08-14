import React, { useState, useEffect, useRef } from "react";

const ITEM_HEIGHT = 50; // фиксированная высота каждого комментария
const VISIBLE_HEIGHT = 400; // высота контейнера (окно просмотра)
const PAGE_SIZE = 20;
const MAX_ITEMS = 100;

async function fetchComments(skip = 0, limit = PAGE_SIZE) {
  const res = await fetch(`https://dummyjson.com/posts?limit=${limit}&skip=${skip}`);
  const json = await res.json();
  return json.posts;
}

const Comment = ({ title }) => {
  return (
    <div
      style={{
        height: ITEM_HEIGHT,
        borderBottom: "1px solid #ccc",
        padding: "8px",
        boxSizing: "border-box",
      }}
    >
      {title}
    </div>
  );
};

export default function LazyComments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);
  const containerRef = useRef();

  const loadMore = async () => {
    if (loading || comments.length >= MAX_ITEMS) return;
    setLoading(true);
    const newComments = await fetchComments(skip, PAGE_SIZE);
    setComments((prev) => [...prev, ...newComments]);
    setSkip(skip + PAGE_SIZE);
    setLoading(false);
  };

  useEffect(() => {
    loadMore(); // загрузка первой порции
  }, []);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    // если прокрутили почти до конца, подгружаем следующую порцию
    if (scrollTop + clientHeight >= scrollHeight - ITEM_HEIGHT && comments.length < MAX_ITEMS) {
      loadMore();
    }
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      style={{
        height: VISIBLE_HEIGHT,
        overflowY: "auto",
        border: "2px solid #333",
        position: "relative",
      }}
    >
      {comments.map((c) => (
        <Comment key={c.id} title={c.title} />
      ))}
      {loading && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            textAlign: "center",
            background: "rgba(255,255,255,0.8)",
          }}
        >
          Загрузка...
        </div>
      )}
    </div>
  );
}
