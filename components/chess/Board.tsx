import { BoardPropsTypes } from "../../types/chess.types";
import InfoSection from "./InfoSection";
import ShowPieceImage from "./ShowPieceImage";
import Timer from "./Timer";

const Board = ({
  board,
  handleDropPiece,
  handleSquareClick,
  selectedSquare,
  onDragStart,
  rowFieldNames,
  possibleMoves,
  ourTimer,
  opponentTimer,
  whiteCaptured,
  blackCaptured,
}: BoardPropsTypes) => {
  return (
    <div className="flex flex-col justify-center gap-2 border border-[#57544f] rounded-xl p-2">
      <div className="flex items-center justify-between">
        <InfoSection
          name="Ali Hassan"
          eloScore={460}
          imageSrc="/pieces/wp.svg"
          capturedPieces={blackCaptured}
          capturedPiecesColor="b"
        />
        <Timer timer={opponentTimer} />
      </div>
      <div className="grid grid-cols-8 overflow-hidden rounded-lg shadow-2xl shadow-slate-950/30 myBoard">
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
                  ${selectedSquare === square ? "bg-yellow-300" : ""} 
                  ${(rowIndex + colIndex) % 2 === 0 ? "bg-[#EBECD0] text-[#739552]" : "bg-[#739552] text-[#EBECD0]"}
                  `}
              >
                {possibleMoves.includes(square) && !piece && (
                  <div
                    className={`w-[28%] h-[28%] bg-[#CACAB3] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full`}
                  />
                )}
                {possibleMoves.includes(square) && piece && (
                  <div
                    className={`w-[80%] h-[80%] border-[4px] border-red-400 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full`}
                  />
                )}
                {rowIndex === 7 && (
                  <span className="absolute bottom-1 font-semibold right-1 text-[14px]">
                    {rowFieldNames[colIndex]}
                  </span>
                )}
                {colIndex === 0 && (
                  <span className="absolute top-1 font-semibold left-1 text-[14px]">
                    {8 - rowIndex}
                  </span>
                )}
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
      <div className="flex items-center justify-between">
        <InfoSection
          name="Ammar"
          eloScore={350}
          imageSrc="/pieces/wp.svg"
          capturedPieces={whiteCaptured}
          capturedPiecesColor="w"
        />
        <Timer timer={ourTimer} />
      </div>
    </div>
  );
};

export default Board;
