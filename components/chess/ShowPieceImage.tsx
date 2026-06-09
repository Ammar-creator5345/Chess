import Image from "next/image";

const ShowPieceImage = ({ piece }: any) => {
  return (
    <Image
      src={`/pieces/${piece.color}${piece.type}.svg`}
      alt="White Pawn"
      width={60}
      height={60}
      className="w-[60px] h-[60px]"
    />
  );
};

export default ShowPieceImage;
