import React, { useState } from "react";

const PLAYER_1_SYMBOL = 1;
const PLAYER_2_SYMBOL = 2;

function randomInt(min = 0, max = 9) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function Game() {
  return {
    field: new Array(9).fill(0),
    makeMove: function () {
      const freeIdxs = [];
      this.field.forEach(function (val, i) {
        val === 0 && freeIdxs.push(i);
      });
      const randomIndex = freeIdxs[randomInt(0, freeIdxs.length - 1)];
      this.field[randomIndex] = 1;
      return randomIndex;
    },
    acceptMove: function (idx) {
      this.field[idx] = 1;
    },
  };
}

function WS() {
  let timeout;
  let callback;
  const game = new Game();

  return {
    send: function (i) {
      game.acceptMove(i);
      timeout = setTimeout(() => {
        const idx = game.makeMove();
        callback(idx);
      }, 1000);
    },
    onmessage: function (cb) {
      callback = cb;
    },
    close: async function () {
      clearTimeout(timeout);
      return Promise.resolve();
    },
  };
}

const cellCss = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "60px",
  height: "60px",
  borderRadius: "6px",
  border: "1px solid #CCC",
  backgroundColor: "#EEE",
  fontSize: "22px",
  fontWeight: "bold",
  cursor: "pointer",
};

const cellCssWin = {
  ...cellCss,
  backgroundColor: "#8bf0b1",
};

const crossCss = {
  color: "red",
};

const oCss = {
  display: "block",
  width: "24px",
  height: "24px",
  borderRadius: "50%",
  border: "6px solid navy",
};

const Cross = () => <span style={crossCss}>❌</span>;
const O = () => <span style={oCss}></span>;

const Cell = ({ value, onClick, win }) => {
  return (
    <div onClick={onClick} style={win ? cellCssWin : cellCss}>
      {value === PLAYER_2_SYMBOL && <Cross />}
      {value === PLAYER_1_SYMBOL && <O />}
    </div>
  );
};

const winningMatrixes = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const whoIsWinner = (field) => {
  const res = [PLAYER_1_SYMBOL, PLAYER_2_SYMBOL].map((player) => {
    const isWinner = winningMatrixes.some((mt) =>
      mt.every((idx) => field[idx] === player)
    );
    return isWinner ? player : 0;
  });
  return res.find((r) => r > 0);
};

function getWinningMatrix(field) {
  return winningMatrixes.find(([i0, i1, i2]) => {
    return field[i0] === field[i1] && field[i0] === field[i2] && field[i0] > 0;
  });
}

const App = () => {
  const getInitial = () => new Array(9).fill(0);
  const [f, setF] = useState(getInitial);
  const [is1P, setIs1P] = useState(true);
  const api = React.useRef(new WS());

  React.useEffect(() => {
    api.current.onmessage((idx) => {
      setF((oldF) => {
        const newF = [...oldF];
        newF[idx] = PLAYER_2_SYMBOL;
        return newF;
      });
      setIs1P(true);
    });
  }, []);

  const winner = whoIsWinner(f);
  const winningStreak = winner ? getWinningMatrix(f) : [];

  React.useEffect(() => {
    if (!winner) return;
    api.current.close().then(() => {
      api.current = new WS();
    });
  }, [winner]);

  function restart() {
    setF(getInitial);
    setIs1P(true);
  }

  const clickHandler = (idx) => {
    if (winner) return;
    if (!is1P) return;
    if (f[idx] > 0) return;

    setF((oldF) => {
      const newF = [...oldF];
      newF[idx] = PLAYER_1_SYMBOL;
      return newF;
    });
    setIs1P(false);
    api.current.send(idx);
  };

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 60px)",
          gap: "4px",
        }}
      >
        {f.map((v, i) => (
          <Cell
            key={i}
            onClick={() => clickHandler(i)}
            value={v}
            win={winningStreak?.includes(i)}
          />
        ))}
      </div>
      <div style={{ marginTop: "20px", fontFamily: "Sans-serif" }}>
        {winner > 0 && "Player " + winner + " wins "}
        {winner !== undefined && <button onClick={restart}>Start over</button>}
        {winner == undefined &&
          (is1P ? "It's player 1 turn" : "Waiting for player 2 move")}
      </div>
    </>
  );
};

export default App;
