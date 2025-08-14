import React, { useEffect, useState, useRef, forwardRef } from "react";
function App() {
  useEffect(() => {
    console.log("App use effect");
  }, []);
  return (
    <div className="App">
      <Child1 />
    </div>
  );
}
const Child1 = () => {
  const ref = useRef();
  useEffect(() => {
    console.log("Child 1 use effect");
    ref.current.focus();
  }, []);
  return (
    <div>
      <Child2 ref={ref} />
    </div>
  );
};
const Child2 = React.forwardRef((_, ref) => {
  useEffect(() => {
    ref.current && console.log("Child 2 ref");
  }, [ref]);
  useEffect(() => {
    console.log("Child 2 use effect");
  }, []);
  return (
    <div>
      <input type="text" placeholder="Change me" />
      <button ref={ref}>Press me</button>
    </div>
  );
});
export default App;
/**
Напишите порядок вывода сообщений в консоль:


*/