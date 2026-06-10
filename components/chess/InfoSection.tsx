import Image from "next/image";
import CapturedPieces from "./CapturedPieces";
import { ChessHistory } from "../../types/chess.types";

const InfoSection = ({
  imageSrc,
  name,
  eloScore,
  capturedPieces,
  capturedPiecesColor,
}: {
  imageSrc: string;
  name: string;
  eloScore: number;
  capturedPieces: ChessHistory[];
  capturedPiecesColor: "w" | "b";
}) => {
  return (
    <div className="flex items-start gap-3">
      <div className="w-[60px] flex items-center justify-center h-[60px] border border-[#57544f] rounded-xl p-2">
        <Image src={imageSrc} alt="" width={40} height={40} />
      </div>
      <div>
        <div className="flex items-center gap-3 mt-1">
          <p className="text-xl font-semibold text-white">{name}</p>
          <p className="text-[#bbbab8] font-medium">({eloScore})</p>
        </div>
        <div className="flex items-center">
          {capturedPieces?.map((move, index) => (
            <Image
              key={index}
              src={`/pieces/${capturedPiecesColor === "w" ? "b" : "w"}${move.captured}.svg`}
              alt="captured"
              width={30}
              height={30}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
