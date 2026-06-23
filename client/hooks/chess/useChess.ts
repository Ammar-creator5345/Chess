"use client";

import { Chess } from "chess.js";
import { DragEvent, useEffect, useState } from "react";
import {
  ChessHistory,
  GameOverState,
  GroupedMoves,
  PromotionMove,
} from "../../types/chess.types";
import useSound from "use-sound";
import socket from "../../lib/socket";

const useChess = () => {
  const [chess, setChess] = useState(new Chess());
  const board = chess.board();
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<string[]>([]);
  const rowFieldNames = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const [dragFrom, setDragFrom] = useState<string | null>(null);
  const [gameOverState, setGameOverState] = useState<GameOverState>(null);
  const [promotionMove, setPromotionMove] = useState<PromotionMove | null>(
    null,
  );
  const [chessHistory, setChessHistory] = useState<ChessHistory[]>([]);
  const [turn, setTurn] = useState<"w" | "b">("w");
  const [reviewIndex, setReviewIndex] = useState<number | null>(null);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const groupedMoves: GroupedMoves[] = [];
  const [roomId, setRoomId] = useState<string | null>(null);
  const [playerColor, setPlayerColor] = useState<"w" | "b" | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(false);
  const [gameMode, setGameMode] = useState<"offline" | "online">("offline");
  const [findingMatch, setFindingMatch] = useState<boolean>(false);
  const whiteCaptured = chessHistory.filter(
    (move) => move.color === "w" && move.captured,
  );
  const blackCaptured = chessHistory.filter(
    (move) => move.color === "b" && move.captured,
  );
  const [moveSound] = useSound("/sounds/move.mp3");
  const [captureSound] = useSound("/sounds/capture.mp3");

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
    if (move.captured) {
      captureSound();
    } else {
      moveSound();
    }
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
    if (piece && piece.color === turn) {
      setSelectedSquare(square);
      const moves = chess
        .moves({ square: square as any, verbose: true })
        .map((move) => move.to);
      setPossibleMoves(moves);
      console.log(moves, "moves");
      return;
    }

    if (!possibleMoves.includes(square)) return;
    if (gameMode === "offline") {
      movePiece(selectedSquare, square);
    } else {
      // if (playerColor === turn) {
      socket.emit("move_attempt", {
        roomId,
        from: selectedSquare,
        to: square,
      });
      // }
    }
    setSelectedSquare(null);
    setPossibleMoves([]);
    // setTurn(chess.turn());
    // console.log("handleSquareClick function ended")
  };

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

  const handleFirst = () => {
    if (chessHistory.length === 0) return;
    const game = new Chess(chessHistory[0].before);
    setChess(game);
    setReviewIndex(0);
    setIsReviewMode(true);
  };
  const handleLatest = () => {
    if (reviewIndex === null) return;
    const index = chessHistory.length - 1;
    const game = new Chess(chessHistory[index].after);
    setChess(game);
    setReviewIndex(null);
    setIsReviewMode(false);
  };

  for (let i = 0; i < chessHistory.length; i += 2) {
    groupedMoves.push({
      white: chessHistory[i],
      black: chessHistory[i + 1] || null,
    });
  }

  const onDragStart = (square: string) => {
    if (isReviewMode) return;
    setDragFrom(square);
    setSelectedSquare(square);
    const moves = chess
      .moves({ square: square as any, verbose: true })
      .map((move) => move.to);
    setPossibleMoves(moves);
  };

  const handleDropPiece = (e: DragEvent<HTMLDivElement>, square: string) => {
    if (isReviewMode) return;
    if (!dragFrom) return;
    if (gameMode === "offline") {
      movePiece(dragFrom, square);
    } else {
      // if (playerColor === turn) {
      socket.emit("move_attempt", { roomId, from: dragFrom, to: square });
      // }
    }
    setDragFrom(null);
    setSelectedSquare(null);
    setPossibleMoves([]);
    // setTurn(chess.turn());
  };
  const handlePromotion = (piece: "q" | "r" | "b" | "n") => {
    if (!promotionMove) return;
    const game = new Chess(chess.fen());
    const move = game.move({
      from: promotionMove.from,
      to: promotionMove.to,
      promotion: piece,
    });
    if (move.captured) {
      captureSound();
    }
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
    // setTurn(chess.turn());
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
  }, [chess]);

  useEffect(() => {
    console.log(selectedSquare, "selectedSquare");
  }, [selectedSquare]);

  useEffect(() => {
    console.log(chessHistory, "history");
    console.log(whiteCaptured, "white captured");
    console.log(blackCaptured, "black captured");
  }, [chessHistory]);

  const findMatch = () => {
    if (!socket.connected) {
      socket.connect();
    }
    socket.emit("find_match");
    setFindingMatch(true);
  };

  useEffect(() => {
    socket.on("game_start", ({ fen, roomId, white }) => {
      console.log("match found", { fen, roomId, white });
      console.log("my socket", socket.id, "white is", white);
      const game = new Chess(fen);
      setFindingMatch(false);
      setRoomId(roomId);
      setChess(game);
      setTurn(game.turn());
      setIsOnline(true);
      setGameMode("online");
      if (white === socket.id) {
        setPlayerColor("w");
      } else {
        setPlayerColor("b");
      }
    });
    socket.on("move_made", ({ fen, move }) => {
      const game = new Chess(fen);
      console.log("move_made", fen, move);
      setChess(new Chess(fen));
      setTurn(game.turn());
      setChessHistory((prev) => [
        ...prev,
        {
          color: move.color,
          from: move.from,
          to: move.to,
          san: move.san,
          captured: move.captured,
          before: move.before,
          after: move.after,
        },
      ]);
    });
    return () => {
      socket.off("game_start");
      socket.off("move_made");
    };
  }, [socket]);

  return {
    chess,
    board,
    selectedSquare,
    possibleMoves,
    rowFieldNames,
    dragFrom,
    gameOverState,
    promotionMove,
    chessHistory,
    turn,
    reviewIndex,
    isReviewMode,
    groupedMoves,
    whiteCaptured,
    blackCaptured,
    movePiece,
    handleSquareClick,
    handleBack,
    handleNext,
    onDragStart,
    handlePromotion,
    handleDropPiece,
    handleLatest,
    handleFirst,
    findMatch,
    setIsOnline,
    setPlayerColor,
    isOnline,
    playerColor,
    roomId,
    findingMatch,
  };
};

export default useChess;
