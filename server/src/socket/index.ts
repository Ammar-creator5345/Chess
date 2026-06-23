import { Server, Socket } from "socket.io";
import { Server as HttpServer } from "node:http";
import { games } from "../gameEngine";
import { Chess } from "chess.js";

const waitingPlayers: string[] = [];

export const initSocket = (server: HttpServer) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log("Player connected: ", socket.id);
    // Find a match
    socket.on("find_match", () => {
      if (
        waitingPlayers.length > 0 &&
        waitingPlayers[waitingPlayers.length - 1] !== socket.id
      ) {
        const opponentId = waitingPlayers.pop()!;
        const roomId = socket.id + "_" + opponentId;

        // const roomData = {
        //   roomId,
        //   white: socket.id,
        //   black: opponentId,
        // };
        socket.join(roomId);
        io.sockets.sockets.get(opponentId)?.join(roomId);

        games.set(roomId, {
          roomId,
          engine: new Chess(),
          white: socket.id,
          black: opponentId,
        });

        // io.to(roomId).emit("match_found", roomData);
        const requiredGame = games.get(roomId);
        io.to(roomId).emit("game_start", {
          roomId,
          fen: requiredGame?.engine.fen(),
          white: socket.id,
          black: opponentId,
        });
        console.log("Match created", roomId);
      } else {
        if (!waitingPlayers.includes(socket.id)) {
          waitingPlayers.push(socket.id);
        }
        console.log("Player waiting...", socket.id);
      }
    });
    socket.on("move_attempt", ({ roomId, to, from }) => {
      console.log({ roomId, to, from });
      const game = games.get(roomId);
      if (!game) return;
      const expectedPlayer =
        game.engine.turn() === "w" ? game.white : game.black;
      console.log("expected", expectedPlayer, "current", socket.id);
      if (socket.id !== expectedPlayer) {
        console.log("not your turn")
        socket.emit("not your turn");
        return;
      }
      const move = game.engine.move({ from, to });
      if (!move) {
        socket.emit("invalid_move");
        return;
      }
      io.to(roomId).emit("move_made", {
        fen: game.engine.fen(),
        move,
      });
    });
    socket.on("disconnect", () => {
      console.log("Player disconnected", socket.id);
      const index = waitingPlayers.indexOf(socket.id);
      if (index !== -1) {
        waitingPlayers.splice(index, 1);
      }
    });
  });
};
