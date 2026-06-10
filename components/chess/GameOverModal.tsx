import { CircleCheck } from "lucide-react";
import Image from "next/image";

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
}: {
  whiteCaptured: any[];
  blackCaptured: any[];
}) => {
  const queensCaptured = whiteCaptured.filter((move) => move.captured === "q");
  const pawnsCaptured = whiteCaptured.filter((move) => move.captured === "p");
  const knightsCaptured = whiteCaptured.filter((move) => move.captured === "n");
  const bishopsCaptured = whiteCaptured.filter((move) => move.captured === "b");
  const rooksCaptured = whiteCaptured.filter((move) => move.captured === "r");

  return (
    <div className="w-[30%] rounded-2xl p-4 absolute top-10 h-[80%] bg-[#302E2B] border shadow-[1px_1px_10px_gray]">
      <h1 className="text-white text-5xl font-bold text-center">You Win</h1>
      <div className="flex items-center gap-3 justify-center mt-2">
        <CircleCheck color="black" />
        <h1 className="text-[#d3cece] text-xl font-semibold text-center">
          Checkmate
        </h1>
      </div>
      <div className="bg-black/10 p-4 border border-[#999696] rounded-2xl filter-[blur(10px)] mt-6">
        <div className="flex items-center justify-between">
          <Section title="Moves Played" subtitle="34" />
          <Section title="Time Used" subtitle="07:14" />
          <Section title="Time Unit" subtitle="(09:00)" />
        </div>
        <div className="flex items-center justify-center flex-col mt-3">
          <h1 className="text-[gray] font-medium">Captured Pieces</h1>
          <div className="flex items-center justify-center gap-5 mt-2">
            {queensCaptured.length > 0 && (
              <div className="flex items-center justify-center">
                <Image
                  src="/pieces/bq.svg"
                  alt="image"
                  width={30}
                  height={30}
                />
                <div>{queensCaptured.length}x</div>
              </div>
            )}
            {rooksCaptured.length > 0 && (
              <div className="flex items-center justify-center">
                <Image
                  src="/pieces/br.svg"
                  alt="image"
                  width={30}
                  height={30}
                />
                <div>{rooksCaptured.length}x</div>
              </div>
            )}
            {bishopsCaptured.length > 0 && (
              <div className="flex items-center justify-center">
                <Image
                  src="/pieces/bb.svg"
                  alt="image"
                  width={30}
                  height={30}
                />
                <div>{bishopsCaptured.length}x</div>
              </div>
            )}
            {knightsCaptured.length > 0 && (
              <div className="flex items-center justify-center">
                <Image
                  src="/pieces/bn.svg"
                  alt="image"
                  width={30}
                  height={30}
                />
                <div>{knightsCaptured.length}x</div>
              </div>
            )}
            {pawnsCaptured.length > 0 && (
              <div className="flex items-center justify-center">
                <Image
                  src="/pieces/bp.svg"
                  alt="image"
                  width={30}
                  height={30}
                />
                <div>{pawnsCaptured.length}x</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
