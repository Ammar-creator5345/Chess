import Image from "next/image";
import { CapturedPiecesProps } from "../../types/chess.types";

const CapturedPieces = ({
  whiteCaptured,
  blackCaptured,
}: CapturedPiecesProps) => {
  return (
    <div className="border p-2 rounded-lg">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl">White Captured:</h1>
        {whiteCaptured?.map((move) => (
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
        {blackCaptured?.map((move) => (
          <Image
            src={`/pieces/w${move.captured}.svg`}
            alt="captured"
            width={60}
            height={60}
          />
        ))}
      </div>
    </div>
  );
};

export default CapturedPieces;
