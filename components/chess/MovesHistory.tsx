import ArrowLeftIcon from "../../assets/svgs/ArrowLeftIcon";
import ArrowRightIcon from "../../assets/svgs/ArrowRIghtIcon";
import BackIcon from "../../assets/svgs/BackIcon";
import NextIcon from "../../assets/svgs/NextIcon";
import { ChessHistory, GroupedMoves } from "../../types/chess.types";
import Button from "../ui/Button";

export default function MovesHistory({
  groupedMoves,
  handleBack,
  handleNext,
  handleLatest,
  handleFirst,
}: {
  groupedMoves: GroupedMoves[];
  handleBack: () => void;
  handleNext: () => void;
  handleLatest: () => void;
  handleFirst: () => void;
}) {
  return (
    <div className="p-3 min-h-[700px] pb-5 border border-[#57544f] rounded-2xl shadow-lg">
      <div>
        <h1 className="text-xl my-2 font-bold">Moves History</h1>
        <div className="flex items-center justify-between gap-2 mt-4">
          <Button icon={<BackIcon />} title="Start" handleClick={handleFirst} />
          <Button
            icon={<ArrowLeftIcon />}
            title="Previous"
            handleClick={handleBack}
          />
          <Button
            icon={<ArrowRightIcon />}
            title="Next"
            handleClick={handleNext}
          />
          <Button
            icon={<NextIcon />}
            title="Latest"
            handleClick={handleLatest}
            isLatest={true}
          />
        </div>
        <div className="mt-6">
          {groupedMoves.map((pair, index) => (
            <div key={index} className="text-lg mt-2 ml-2">
              <div className="flex gap-4">
                <span className="">{index + 1}.</span>
                <div className="flex items-center gap-3">
                  <span className="w-20">{pair.white?.san}</span>
                  <span className="w-20">{pair.black?.san}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
