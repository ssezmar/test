import React, { memo, useState, useEffect } from "react";
 
const textApi = () =>
  fetch(
    "https://api.api-ninjas.com/v1/loremipsum?paragraphs=1",
 
    {
      headers: {
        "X-Api-Key": "O51p7WceM2sr9ulYWRdn9Q==uyLPVuzh7hUv4sAj",
      },
    },
  ).then((r) => r.json());
 
const mark = (source, substr, ignoreCase) => {
  if (!substr.length) {
    return [source];
  }
 
  const haystack = ignoreCase ? source.toLowerCase() : source;
  const needle = ignoreCase ? substr.toLowerCase() : substr;
 
  if (!haystack.includes(needle)) return [haystack];
 
  let pos = 0;
 
  return haystack.split(needle).reduce((acc, chunk, i) => {
    if (i > 0) {
      const sourceChunk = source.substring(pos, pos + needle.length);
      acc.push(<u style={{ background: "yellow" }}>{sourceChunk}</u>);
 
      pos += needle.length;
    }
    const anotherChunk = source.substring(pos, pos + chunk.length);
    pos += chunk.length;
 
    acc.push(anotherChunk);
 
    return acc;
  }, []);
};
 
const App = () => {
  const [input, setInput] = useState("o");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
 
  const loadText = () => {
    setLoading(true);
    setError(null);
    textApi()
      .then(({ text, error }) => {
        if (error) {
          return setError(error);
        }
        if (text) {
          return setText((prevText) => prevText + text);
        }
      })
 
      .finally(() => {
        setLoading(false);
      });
  };
 
  useEffect(loadText, []);
 
  const handleChange = (e) => {
    setInput(e.target.value);
  };
 
  const markedText = mark(text, input, ignoreCase);
 
  const numChunks = Math.ceil(markedText.length / 2);
  const toggleCase = () => setIgnoreCase((c) => !c);
  return (
    <div style={{ margin: "20px", fontFamily: "sans-serif" }}>
      <input
        placeholder="search string"
        type="text"
        onChange={handleChange}
        value={input}
      />
 
      {numChunks > 1 && (
        <span style={{ display: "inline-block", marginLeft: "12px" }}>
          matches: {numChunks - 1}
        </span>
      )}
 
      <div>
        <input type="checkbox" onChange={toggleCase} checked={ignoreCase} />{" "}
        ignore case
      </div>
 
      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <div style={{ marginTop: "24px" }}>{markedText}</div>
      )}
 
      {loading ? (
        <progress />
      ) : (
        <p style={{ marginTop: "24px" }}>
          <button onClick={loadText}> more </button>
        </p>
      )}
    </div>
  );
};
 
export default App;