"use client";

import { Chess } from "chess.js";
import { useEffect, useState } from "react";

const useTimer = (chess: Chess) => {
  const [ourTimer, setOurTimer] = useState<number>(300);
  const [opponentTimer, setOpponentTimer] = useState<number>(300);

  useEffect(() => {
    // time manager
    const interval = setInterval(() => {
      if (chess.isGameOver()) {
        clearInterval(interval);
        return;
      }
      if (chess.turn() === "w") {
        setOurTimer((prev) => prev - 1);
      } else {
        setOpponentTimer((prev) => prev - 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [chess]);

  return { ourTimer, opponentTimer };
};

export default useTimer;
