export default function MovesHistory({
  groupedMoves,
}: {
  groupedMoves: any[];
}) {
  return (
    <div className="border p-2 rounded-lg">
      <div>
        {groupedMoves.map((pair: any, index: number) => (
          <div key={index} className="flex gap-6">
            <span className="w-6">{index + 1}.</span>

            <span className="w-20">{pair.white?.san}</span>

            <span className="w-20">{pair.black?.san}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
