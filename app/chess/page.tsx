"use client";

import Board from "../../components/chess/Board";
import CapturedPieces from "../../components/chess/CapturedPieces";
import GameControls from "../../components/chess/GameControls";
import MovesHistory from "../../components/chess/MovesHistory";
import PromotionModal from "../../components/chess/PromotionModal";
import Timer from "../../components/chess/Timer";
import useChess from "../../hooks/chess/useChess";
import useTimer from "../../hooks/chess/useTimer";
import { ShowTimer } from "../../utils/showTimer";

const ChessPage = () => {
  console.log("useChess", useChess);
  console.log("typeof", typeof useChess);
  const {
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
  } = useChess();

  const { ourTimer, opponentTimer } = useTimer(chess);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <Board
        board={board}
        handleDropPiece={handleDropPiece}
        handleSquareClick={handleSquareClick}
        selectedSquare={selectedSquare}
        onDragStart={onDragStart}
        rowFieldNames={rowFieldNames}
        possibleMoves={possibleMoves}
      />
      {promotionMove && (
        <PromotionModal
          handlePromotion={handlePromotion}
          promotionMove={promotionMove}
        />
      )}
      <Timer ourTimer={ourTimer} opponentTimer={opponentTimer} />
      <MovesHistory groupedMoves={groupedMoves} />
      <CapturedPieces
        whiteCaptured={whiteCaptured}
        blackCaptured={blackCaptured}
      />
      <GameControls handleBack={handleBack} handleNext={handleNext} />
    </div>
  );
};

export default ChessPage;
