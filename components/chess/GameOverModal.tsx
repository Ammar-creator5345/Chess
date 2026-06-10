import { CircleCheck } from "lucide-react";
import Image from "next/image";
import { ChessHistory } from "../../types/chess.types";
import { ShowTimer } from "../../utils/showTimer";

const Section = ({ title, subtitle }: { title: string; subtitle: string }) => {
  return (
    <div className="flex flex-col items-center">
      <h1 className="text-[gray] font-medium">{title}</h1>
      <p className="text-white text-2xl font-semibold">{subtitle}</p>
    </div>
  );
};

const GameOverModal = ({
  whiteCaptured,
  blackCaptured,
  chessHistory,
  ourTimer,
}: {
  whiteCaptured: ChessHistory[];
  blackCaptured: ChessHistory[];
  chessHistory: ChessHistory[];
  ourTimer: number;
}) => {
  const usedTime = 300 - ourTimer;
  const capturedPieces = whiteCaptured.reduce(
    (acc: Record<string, number>, value) => {
      const piece = value.captured;
      if (!piece) return acc;
      acc[piece] = acc[piece] ? acc[piece] + 1 : 1;
      return acc;
    },
    {},
  );

  const pieces = [
    { type: "q", image: "/pieces/bq.svg" },
    { type: "r", image: "/pieces/br.svg" },
    { type: "b", image: "/pieces/bb.svg" },
    { type: "n", image: "/pieces/bn.svg" },
    { type: "p", image: "/pieces/bp.svg" },
  ];
  // console.log(capturedPieces, "captured pieces");

  return (
    <div className="bg-black/60 absolute inset-0 flex items-center justify-center">
      <div className="w-[30%] rounded-2xl p-4 pt-8 absolute  h-[80%] bg-[#302E2B] border shadow-[1px_1px_10px_gray]">
        <h1 className="text-white text-5xl font-bold text-center">You Win</h1>
        <div className="flex items-center gap-3 justify-center mt-2">
          <h1 className="text-[#d3cece] text-xl font-semibold text-center">
            by Checkmate
          </h1>
        </div>
        <div className="bg-black/10 p-4 border border-[#999696] rounded-2xl filter-[blur(10px)] mt-6">
          <div className="flex items-center justify-between">
            <Section
              title="Moves Played"
              subtitle={chessHistory.length.toString()}
            />
            <Section title="Time Used" subtitle={ShowTimer(usedTime)} />
            <Section title="Time Unit" subtitle="(09:00)" />
          </div>
          <div className="flex items-center justify-center flex-col mt-3">
            <h1 className="text-[gray] font-medium">Captured Pieces</h1>
            <div className="flex items-center justify-center gap-5 mt-2">
              {pieces.map((piece, index) => {
                const count = capturedPieces[piece.type];
                if (!count) return null;
                return (
                  <div key={index} className="flex items-center justify-center">
                    <Image src={piece.image} alt="img" width={30} height={30} />
                    <h1>{count}x</h1>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-5">
          <button className="w-full p-5 text-2xl rounded-xl text-center font-bold bg-[#78AF4C] text-white flex items-center justify-center">
            Game Review
          </button>
        </div>
        <div className="flex items-center justify-center gap-2 mt-3">
          <button className="w-full py-4 text-lg font-semibold rounded-xl flex items-center justify-center bg-[#403F3C]">
            Play Again
          </button>
          <button className="w-full py-4 text-lg font-semibold rounded-xl flex items-center justify-center bg-[#403F3C]">
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
