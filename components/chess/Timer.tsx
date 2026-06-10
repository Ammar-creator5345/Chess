import { TimerIcon } from "lucide-react";
import { TimerProps } from "../../types/chess.types";
import { ShowTimer } from "../../utils/showTimer";

export default function Timer({ timer }: TimerProps) {
  return (
    <div className="flex flex-col ml-2 w-fit">
      <div className="flex items-center justify-center gap-2 p-3 pr-5 bg-[white] text-black rounded-2xl">
        <TimerIcon size={30} />
        <p className="text-xl font-semibold">{ShowTimer(timer)}</p>
      </div>
    </div>
  );
}
