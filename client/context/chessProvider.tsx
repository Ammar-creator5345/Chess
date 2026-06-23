"use client"
import { createContext, ReactNode, useContext } from "react";
import useChess from "../hooks/chess/useChess";

export const ChessContext = createContext<null | any>(null);
export const ChessContextProvider = ({ children }: { children: ReactNode }) => {
  const chess = useChess();
  return (
    <ChessContext.Provider value={chess}>{children}</ChessContext.Provider>
  );
};

export const useChessContext = () => {
  return useContext(ChessContext);
};
