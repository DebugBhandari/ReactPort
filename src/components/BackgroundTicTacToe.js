import React, { useEffect, useRef, useState } from "react";

const emptyBoard = () => Array(9).fill(null);

export const BackgroundTicTacToe = () => {
  const [marks, setMarks] = useState(emptyBoard);
  const lastCell = useRef(null);
  const nextMark = useRef("X");
  const resetTimer = useRef(null);

  useEffect(() => {
    const markCell = (event) => {
      const column = Math.min(2, Math.floor((event.clientX / window.innerWidth) * 3));
      const row = Math.min(2, Math.floor((event.clientY / window.innerHeight) * 3));
      const cell = row * 3 + column;

      if (lastCell.current === cell) return;
      lastCell.current = cell;

      setMarks((currentMarks) => {
        if (currentMarks[cell]) return currentMarks;

        const updatedMarks = [...currentMarks];
        updatedMarks[cell] = nextMark.current;
        nextMark.current = nextMark.current === "X" ? "O" : "X";

        if (updatedMarks.every(Boolean)) {
          window.clearTimeout(resetTimer.current);
          resetTimer.current = window.setTimeout(() => {
            lastCell.current = null;
            nextMark.current = "X";
            setMarks(emptyBoard());
          }, 1400);
        }

        return updatedMarks;
      });
    };

    window.addEventListener("pointermove", markCell, { passive: true });

    return () => {
      window.removeEventListener("pointermove", markCell);
      window.clearTimeout(resetTimer.current);
    };
  }, []);

  return (
    <div className="background-tictactoe" aria-hidden="true">
      {marks.map((mark, index) => (
        <div className="background-tictactoe-cell" key={index}>
          {mark && <span className={`background-tictactoe-mark mark-${mark.toLowerCase()}`}>{mark}</span>}
        </div>
      ))}
    </div>
  );
};