import { Chess } from "chess.js";

type Game = {
  roomId: string;
  engine: Chess;
  white: string;
  black: string;
};

export const games = new Map<string, Game>();
