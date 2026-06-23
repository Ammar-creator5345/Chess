"use client";

import Board from "../../components/chess/Board";
import CapturedPieces from "../../components/chess/CapturedPieces";
import GameControls from "../../components/chess/GameControls";
import GameOverModal from "../../components/chess/GameOverModal";
import MovesHistory from "../../components/chess/MovesHistory";
import PromotionModal from "../../components/chess/PromotionModal";
import Timer from "../../components/chess/Timer";
import { useChessContext } from "../../context/chessProvider";
import useChess from "../../hooks/chess/useChess";
import useTimer from "../../hooks/chess/useTimer";
import { ShowTimer } from "../../utils/showTimer";

const ChessPage = () => {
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
    handleLatest,
    handleFirst,
  } = useChessContext();

  const { ourTimer, opponentTimer } = useTimer(chess);

  return (
    <div className="min-h-screen bg-[#302E2B] text-slate-100 flex gap-6 items-start justify-center p-6">
      <Board
        board={board}
        handleDropPiece={handleDropPiece}
        handleSquareClick={handleSquareClick}
        selectedSquare={selectedSquare}
        onDragStart={onDragStart}
        rowFieldNames={rowFieldNames}
        possibleMoves={possibleMoves}
        ourTimer={ourTimer}
        opponentTimer={opponentTimer}
        whiteCaptured={whiteCaptured}
        blackCaptured={blackCaptured}
      />
      <MovesHistory
        groupedMoves={groupedMoves}
        handleBack={handleBack}
        handleNext={handleNext}
        handleLatest={handleLatest}
        handleFirst={handleFirst}
      />
      {promotionMove && (
        <PromotionModal
          handlePromotion={handlePromotion}
          promotionMove={promotionMove}
        />
      )}
      {/* {gameOverState && ( */}
      <GameOverModal
        whiteCaptured={whiteCaptured}
        blackCaptured={blackCaptured}
        chessHistory={chessHistory}
        ourTimer={ourTimer}
        gameOverState={gameOverState}
      />
      {/* )} */}
    </div>
  );
};

export default ChessPage;
