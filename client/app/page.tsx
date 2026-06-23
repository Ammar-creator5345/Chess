"use client";
import { useRouter } from "next/navigation";
import useChess from "../hooks/chess/useChess";
import { useEffect } from "react";
import { useChessContext } from "../context/chessProvider";

export default function Home() {
  const { findMatch, isOnline, roomId, playerColor, findingMatch } =
    useChessContext();
  const router = useRouter();
  console.log({ playerColor, roomId, isOnline });

  useEffect(() => {
    if (!roomId) return;
    router.push("/chess");
  }, [router, roomId]);

  return (
    <div>
      <div className="flex flex-col items-center justify-center gap-5 mt-10 m-auto w-[400px]">
        <button
          onClick={() => {
            findMatch();
          }}
          className="p-4 w-full text-2xl font-bold bg-green-500 text-black rounded-3xl shadow-sm text-center flex items-center justify-center"
        >
          Play Online
        </button>
        <button
          onClick={() => router.push("/chess")}
          className="p-4 w-full text-2xl font-bold bg-green-500 text-black rounded-3xl shadow-sm text-center flex items-center justify-center"
        >
          Play Offline
        </button>
      </div>
      {findingMatch && (
        <div className="w-full h-full bg-white border text-center text-4xl text-black">
          <h1>Finding your opponent</h1>
        </div>
      )}
    </div>
  );
}
