import { GameControlsProps } from "../../types/chess.types";

const GameControls = ({ handleBack, handleNext }: GameControlsProps) => {
  return (
    <div>
      <button onClick={handleBack} className="border p-2 rounded-md">
        Back
      </button>
      <button onClick={handleNext} className="border p-2 rounded-md">
        Next
      </button>
    </div>
  );
};

export default GameControls;
