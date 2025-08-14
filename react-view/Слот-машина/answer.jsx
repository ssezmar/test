import React, { useState, useEffect, useCallback, useMemo } from "react";
function randomInt(min = 0, max = 9) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}
/**
  Функция имитирует рандомайзер вращения барабана с постепенной остановкой
  - используй onRoll для анимации вращения (смена текущего значения на барабане)
  - и onStop для оповещения, когда барабан закончил крутиться
*/
function runSpinner( onRoll, onStop) {
  const velocityPerRound = 200;
  const initialSpinTime = 50;
  const initialVelocity = randomInt(3000, 5000);
  let remainVelocity = initialVelocity;
  const round = () => {
    const nextRoundSpinTime = (initialVelocity - remainVelocity) / 10;
    remainVelocity -= velocityPerRound;
    if (remainVelocity < 0) {
      onStop();
      return;
    }
    onRoll();
    setTimeout(round, nextRoundSpinTime);
  };
  setTimeout(round, initialSpinTime);
};
///----////
const Roller = ({ isSpinning, finishSpin }) => {
  const [value, setValue] = useState(randomInt);
  const [isFinished, setIsFinished] = useState(false);
  const nextValue = (v) => (v > 8 ? 0 : v + 1);
  useEffect(() => {
    if (isFinished) {
      finishSpin(value);
    }
  }, [isFinished]);
  useEffect(() => {
    if (isSpinning) {
      setIsFinished(false);
      runSpinner(
        () => setValue(nextValue),
        () => setIsFinished(true),
      );
    }
  }, [isSpinning]);
  return <span>{value}</span>;
};
function App() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState([]);
  const notify = (val) => setResult((res) => [...res, val]);
  const [message, setMessage] = useState("");
  const measureWinner = (results) => {
    return new Set(results).size === 1;
  };
  useEffect(() => {
    if (result.length === 3) {
      setIsSpinning(false);
      const isWinner = measureWinner(result);
      setMessage(isWinner ? "You are winner" : "Try again");
    }
  }, [result]);
  useEffect(() => {
    if (isSpinning) {
      setResult([]);
      setMessage("");
    }
  }, [isSpinning]);
  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <div style={{ fontSize: "64px" }}>
        <Roller isSpinning={isSpinning} finishSpin={notify} />
        <Roller isSpinning={isSpinning} finishSpin={notify} />
        <Roller isSpinning={isSpinning} finishSpin={notify} />
      </div>
      <button onClick={() => setIsSpinning(true)} disabled={isSpinning} style={{margin:'5px 30px'}}>
        spin!
      </button>
      <div style={{ fontSize: "24px" }}>{message}</div>
    </div>
  );
}
export default App;