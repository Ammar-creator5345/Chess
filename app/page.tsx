"use client";
import { Chess } from "chess.js";
import Image from "next/image";
import { TransformStreamDefaultController } from "node:stream/web";
import { DragEvent, useEffect, useRef, useState } from "react";

const ShowPieceImage = ({ piece }: any) => {
  return (
    <Image
      //      /pieces/wp.svg
      src={`/pieces/${piece.color}${piece.type}.svg`}
      alt="White Pawn"
      width={60}
      height={60}
      className="w-[60px] h-[60px]"
    />
  );
};

type GameOverState =
  | "checkmate"
  | "stalemate"
  | "threefold repetition"
  | "insufficient material"
  | "timeout"
  | null;

export default function Home() {
  const [chess, setChess] = useState(new Chess());
  const board = chess.board();
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<string[]>([]);
  const rowFieldNames = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const [dragFrom, setDragFrom] = useState<string | null>(null);
  const [ourTimer, setOurTimer] = useState<number>(300);
  const [opponentTimer, setOpponentTimer] = useState<number>(300);
  const [gameOverState, setGameOverState] = useState<GameOverState>(null);
  const [promotionMove, setPromotionMove] = useState<{
    from: string;
    to: string;
    color: "w" | "b";
  } | null>(null);
  const [chessHistory, setChessHistory] = useState<any[]>([]);
  const [turn, setTurn] = useState<"w" | "b">("w");
  const [reviewIndex, setReviewIndex] = useState<number | null>(null);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const whiteCaptured = chessHistory.filter(
    (move) => move.color === "w" && move.captured,
  );
  const blackCaptured = chessHistory.filter(
    (move) => move.color === "b" && move.captured,
  );

  useEffect(() => {
    console.log(selectedSquare, "selectedSquare");
  }, [selectedSquare]);

  const handleSquareClick = (piece: any, square: string) => {
    // Clicked the same square again, deselect it
    if (isReviewMode) return;
    if (selectedSquare === square) {
      setSelectedSquare(null);
      setPossibleMoves([]);
      return;
    }
    // Nothing selected yet
    if (!selectedSquare) {
      if (!piece) return;
      setSelectedSquare(square);
      const moves = chess
        .moves({ square: square as any, verbose: true })
        .map((move) => move.to);
      setPossibleMoves(moves);
      console.log(moves, "moves");
      return;
    }

    // If click one of your own pieces,switch selection
    if (piece && piece.color === chess.turn()) {
      setSelectedSquare(square);
      const moves = chess
        .moves({ square: square as any, verbose: true })
        .map((move) => move.to);
      setPossibleMoves(moves);
      console.log(moves, "moves");
      return;
    }

    // Show possible moves for selected piece
    if (!possibleMoves.includes(square)) return;
    movePiece(selectedSquare, square);
    setSelectedSquare(null);
    setPossibleMoves([]);
    setTurn(chess.turn());
    // console.log("handleSquareClick function ended")
  };

  const handleDropPiece = (e: DragEvent<HTMLDivElement>, square: string) => {
    if (isReviewMode) return;
    if (!dragFrom) return;
    movePiece(dragFrom, square);
    setDragFrom(null);
    setSelectedSquare(null);
    setPossibleMoves([]);
    setTurn(chess.turn());
  };
  const handlePromotion = (piece: "q" | "r" | "b" | "n") => {
    if (!promotionMove) return;
    const game = new Chess(chess.fen());
    const move = game.move({
      from: promotionMove.from,
      to: promotionMove.to,
      promotion: piece,
    });
    if (move) {
      setChess(game);
      setChessHistory((prev) => [
        ...prev,
        {
          color: move.color,
          from: move.from,
          to: move.to,
          captured: move.captured,
          san: move.san,
          after: move.after,
          before: move.before,
        },
      ]);
    }
    setPromotionMove(null);
    setTurn(chess.turn());
  };

  useEffect(() => {
    const isCheckmate = chess.isCheckmate();
    const isStalemate = chess.isStalemate();
    const isThreefold = chess.isThreefoldRepetition();
    const isInsufficientMaterial = chess.isInsufficientMaterial();

    let state: GameOverState = null;
    if (isCheckmate) {
      state = "checkmate";
    } else if (isStalemate) {
      state = "stalemate";
    } else if (isThreefold) {
      state = "threefold repetition";
    } else if (isInsufficientMaterial) {
      state = "insufficient material";
    } else {
      state = null;
    }
    setGameOverState(state);
    if (!state) return;
    setTimeout(() => {
      alert(`Game Over: ${state}`);
    }, 700);
  }, [chess]);

  const ShowTimer = (time: number) => {
    return (
      Math.floor(time / 60)
        .toString()
        .padStart(2, "0") +
      ":" +
      (time % 60).toString().padStart(2, "0")
    );
  };

  useEffect(() => {
    // time manager
    const interval = setInterval(() => {
      if (chess.turn() === "w") {
        setOurTimer((prev) => prev - 1);
      } else {
        setOpponentTimer((prev) => prev - 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [chess]);

  useEffect(() => {
    console.log(chessHistory, "history");
  }, [chessHistory]);

  const movePiece = (from: string, to: string) => {
    const moves = chess.moves({ square: from as any, verbose: true });
    const targetMove = moves.find((move) => move.to === to);
    if (!targetMove) return;
    if (targetMove.promotion) {
      setPromotionMove({
        from,
        to,
        color: targetMove.color,
      });
      return;
    }
    const game = new Chess(chess.fen());
    const move = game.move({
      from,
      to,
    });
    console.log("move", move);
    if (move) {
      setChess(game);
      setChessHistory((prev) => {
        const newHistory = [
          ...prev,
          {
            color: move.color,
            from: move.from,
            to: move.to,
            captured: move.captured,
            san: move.san,
            after: move.after,
            before: move.before,
          },
        ];
        return newHistory;
      });
    }
  };

  const groupedMoves: any[] = [];
  for (let i = 0; i < chessHistory.length; i += 2) {
    groupedMoves.push({
      white: chessHistory[i],
      black: chessHistory[i + 1] || null,
    });
  }

  const handleBack = () => {
    if (chessHistory.length === 0) return;
    setIsReviewMode(true);

    const index =
      reviewIndex === null
        ? chessHistory.length - 1
        : Math.max(0, reviewIndex - 1);

    setReviewIndex(index);

    const game = new Chess(chessHistory[index].before);
    setChess(game);
  };

  const handleNext = () => {
    if (reviewIndex === null) return;

    const nextIndex = reviewIndex + 1;

    if (nextIndex >= chessHistory.length) {
      setIsReviewMode(false);
      setReviewIndex(null);

      const game = new Chess(chessHistory[chessHistory.length - 1].after);

      setChess(game);
      return;
    }

    setReviewIndex(nextIndex);

    const game = new Chess(chessHistory[nextIndex].after);
    setChess(game);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="grid grid-cols-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-7 shadow-2xl shadow-slate-950/30 myBoard">
        {board.map((row, rowIndex) =>
          row.map((piece, colIndex) => {
            const square = rowFieldNames[colIndex] + (8 - rowIndex);
            return (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                }}
                onDrop={(e) => handleDropPiece(e, square)}
                onClick={() => handleSquareClick(piece, square)}
                key={`${rowIndex}-${colIndex}`}
                className={`relative w-[70px] h-[70px] flex items-center justify-center 
                  ${selectedSquare === square ? "border-4 border-yellow-400" : ""} 
                  ${(rowIndex + colIndex) % 2 === 0 ? "bg-[#dbcbcb]" : "bg-[#463d3d]"}
                  `}
              >
                <div
                  className={`w-1/4 h-1/4 bg-green-700 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${possibleMoves.includes(square) ? "block" : "hidden"}`}
                />
                {piece ? (
                  <div
                    className={`w-fit h-fit transition-transform duration-150 active:scale-110 ${piece ? "cursor-grab active:cursor-grabbing" : ""}`}
                    draggable={!!piece}
                    onDragStart={() => {
                      if (isReviewMode) return;
                      setDragFrom(square);
                      const moves = chess
                        .moves({ square: square as any, verbose: true })
                        .map((move) => move.to);
                      setPossibleMoves(moves);
                    }}
                  >
                    <ShowPieceImage piece={piece} />
                  </div>
                ) : null}
              </div>
            );
          }),
        )}
      </div>
      {promotionMove && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 flex gap-3">
            {["q", "r", "b", "n"].map((piece) => (
              <button
                key={piece}
                onClick={() => handlePromotion(piece as "q" | "r" | "b" | "n")}
                className="p-2 hover:bg-slate-200 rounded"
              >
                <Image
                  src={`/pieces/${promotionMove.color}${piece}.svg`}
                  alt={piece}
                  width={60}
                  height={60}
                />
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-col ml-2">
        <div className="text-xl">Our Timer:{ShowTimer(ourTimer)}</div>
        <div className="text-xl">Opponent Timer:{ShowTimer(opponentTimer)}</div>
      </div>
      <div className="border p-2 rounded-lg">
        <div>
          {groupedMoves.map((pair, index) => (
            <div key={index} className="flex gap-6">
              <span className="w-6">{index + 1}.</span>

              <span className="w-20">{pair.white?.san}</span>

              <span className="w-20">{pair.black?.san}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="border p-2 rounded-lg">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl">White Captured:</h1>
          {whiteCaptured.map((move) => (
            <Image
              src={`/pieces/b${move.captured}.svg`}
              alt="captured"
              width={60}
              height={60}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl">Black Captured:</h1>
          {blackCaptured.map((move) => (
            <Image
              src={`/pieces/w${move.captured}.svg`}
              alt="captured"
              width={60}
              height={60}
            />
          ))}
        </div>
      </div>
      <div>
        <button onClick={handleBack} className="border p-2 rounded-md">
          Back
        </button>
        <button onClick={handleNext} className="border p-2 rounded-md">
          Next
        </button>
      </div>
    </main>
  );
}
