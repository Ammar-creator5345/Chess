import { DragEvent } from "react";

export type GameOverState =
  | "checkmate"
  | "stalemate"
  | "threefold repetition"
  | "insufficient material"
  | "timeout"
  | null;

export interface Board {
  square: string;
  type: string;
  color: string;
}

export interface BoardPropsTypes {
  board: (ChessPiece | null)[][]; // 2D array from chess.js
  handleDropPiece: (e: React.DragEvent<HTMLDivElement>, square: string) => void;
  handleSquareClick: (piece: ChessPiece | null, square: string) => void;
  selectedSquare: string | null;
  possibleMoves: string[]; // ✅ Added this
  onDragStart: (square: string) => void; // ✅ Changed to accept square
  rowFieldNames: string[];
}

export interface ChessPiece {
  type: "p" | "n" | "b" | "r" | "q" | "k";
  color: "w" | "b";
}

export interface PromotionMove {
  from: string;
  to: string;
  color: "b" | "w";
}

export interface PromotionModalProps {
  handlePromotion: (piece: "q" | "r" | "b" | "n") => void;
  promotionMove: PromotionMove | null;
}

export interface TimerProps {
  ourTimer: number;
  opponentTimer: number;
}


export interface CapturedPiecesProps {
  whiteCaptured: any[];
  blackCaptured: any[];
}


export interface GameControlsProps {
  handleBack: () => void;
  handleNext: () => void;
}