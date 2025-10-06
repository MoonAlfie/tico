import { useState, useEffect } from "react";
import clsx from "clsx";

export default function App() {
  const [user, setUser] = useState(1);
  const [winner, setWinner] = useState("");
  const [switcher, setSwitcher] = useState(true);

  const [board, setBoard] = useState([
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ]);

  useEffect(() => {
    checkWin();
  }, [board]);

  function restartGame() {
    setBoard([
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ]);

    setWinner("");
  }

  function checkWin() {
    const positions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    let squares = [].concat.apply([], board);

    for (let i = 0; i < positions.length; i++) {
      const [a, b, c] = positions[i];

      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        setWinner(user === 1 ? 2 : 1);
      }
    }
  }

  function selectedItem(i, p) {
    const tempBoard = [...board];

    if (tempBoard[i][p] == null) {
      let symbol = user === 1 ? "o" : "x";

      tempBoard[i][p] = symbol;

      setBoard(tempBoard);

      let tempUser = user && (user === 1 ? 2 : 1);

      setUser(tempUser);
    } else {
      alert("please, select different cell");
      return;
    }
  }

  const accent = user === 1 ? "#2ecc71" : "#8e44ad";

  const switchOff = () => {
    console.log(switcher);
    setSwitcher(!switcher);
  };

  return (
    <div className="font-space relative flex min-h-screen flex-col place-items-center justify-center bg-gray-900 text-white">
      <div className="absolute right-10 top-20">
        <img
          src={switcher ? "/icons/on.svg" : "/icons/off.svg"}
          className="h-6 w-auto cursor-pointer md:h-10"
          onClick={() => switchOff()}
        />
      </div>

      <div className="absolute left-10 top-20 md:left-1/2 md:top-5">
        <img src="/icons/logo.png" className="h-6 w-auto md:h-10" />
      </div>

      <h2
        className={`mb-8 text-5xl md:text-9xl ${switcher ? "neon-pinko-title" : "big-title"}`}
      >
        Tic Tac Toe
      </h2>
      <div className="flex flex-col gap-8">
        <header
          style={{ "--accent": accent }}
          className={clsx(
            "container mx-auto rounded border px-4 py-2 text-center",

            "text-[var(--accent)] transition-[box-shadow,border-color,transform] duration-200 ease-out",

            "border-[var(--accent)] ring-1 ring-[var(--accent)] ring-offset-2 ring-offset-slate-900",
            "shadow-[0_0_10px_var(--accent)]",

            "hover:scale-[1.01] hover:shadow-[0_0_18px_var(--accent),0_0_48px_var(--accent)]",
          )}
        >
          player
          <span className="mx-2 font-semibold text-[var(--accent)]">
            {user}
          </span>
          turn
        </header>
        <div>
          {board.map((row, i) => (
            <div className="flex" key={i}>
              {row.map((item, p) => (
                <div
                  style={{ "--accent": accent }}
                  className="m-[0.05rem] flex h-20 w-20 items-center justify-center rounded border-2 border-white/40 bg-transparent text-4xl text-white/90 transition-[transform,box-shadow,border-color,color,background-color] duration-200 ease-out hover:scale-[1.04] hover:border-[var(--accent)] hover:bg-[color:color-mix(in_oklab,var(--accent)_10%,transparent)] hover:text-[var(--accent)] hover:shadow-[0_0_16px_var(--accent),0_0_40px_color-mix(in_oklab,var(--accent)_45%,transparent)] hover:ring-2 hover:ring-[var(--accent)] hover:ring-offset-2 hover:ring-offset-slate-900"
                  onClick={() => selectedItem(i, p)}
                  key={p}
                >
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
        <button
          onClick={restartGame}
          className="border-restart text-restart ring-restart hover:bg-restart/15 min-h-10 w-full rounded border-2 bg-transparent px-4 py-4 ring-1 ring-offset-2 ring-offset-slate-900 transition-all duration-200 hover:scale-[1.02] hover:text-white hover:shadow-[0_0_18px_#eb4d4b,0_0_48px_#eb4d4b]"
        >
          Restart game
        </button>

        <div
          className={`fixed inset-0 z-50 grid place-items-center bg-black/40 ${winner !== "" ? "opacity-100" : "pointer-events-none opacity-0 transition-opacity duration-200"}`}
        >
          <div className="flex w-[min(90vw,28rem)] flex-col items-center justify-center gap-8 rounded-xl bg-[#192a56] px-6 py-8 text-2xl shadow-2xl ring-1 ring-white/10">
            <p className="neon-pinko-title text-3xl font-semibold">
              We have a winner!
            </p>
            <p>Player {user} has won the game!</p>

            <button
              className="text-restart border-restart hover:bg-restart min-h-10 w-full rounded border-2 bg-transparent py-4 transition-colors duration-150 hover:text-white"
              onClick={restartGame}
            >
              Restart game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
