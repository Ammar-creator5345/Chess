import { BoardPropsTypes } from "../../types/chess.types";
import ShowPieceImage from "./ShowPieceImage";

const Board = ({
  board,
  handleDropPiece,
  handleSquareClick,
  selectedSquare,
  onDragStart,
  rowFieldNames,
  possibleMoves,
}: BoardPropsTypes) => {
  // const board = board;
  return (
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
                  onDragStart={() => onDragStart(square)}
                >
                  <ShowPieceImage piece={piece} />
                </div>
              ) : null}
            </div>
          );
        }),
      )}
    </div>
  );
};

export default Board;
