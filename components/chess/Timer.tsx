import { TimerProps } from "../../types/chess.types";
import { ShowTimer } from "../../utils/showTimer";



export default function Timer({ ourTimer, opponentTimer }: TimerProps) {
  return (
    <div className="flex flex-col ml-2">
      <div className="text-xl">Our Timer:{ShowTimer(ourTimer)}</div>
      <div className="text-xl">Opponent Timer:{ShowTimer(opponentTimer)}</div>
    </div>
  );
}
