import Image from "next/image";
import { PromotionModalProps } from "../../types/chess.types";

const PromotionModal = ({
  handlePromotion,
  promotionMove,
}: PromotionModalProps) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-4 flex gap-3">
        {["q", "r", "b", "n"].map((piece) => (
          <button
            key={piece}
            onClick={() => handlePromotion(piece as "q" | "r" | "b" | "n")}
            className="p-2 hover:bg-slate-200 rounded"
          >
            <Image
              src={`/pieces/${promotionMove?.color}${piece}.svg`}
              alt={piece}
              width={60}
              height={60}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default PromotionModal;
