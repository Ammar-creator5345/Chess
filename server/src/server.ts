import app from "./app";
import { initSocket } from "./socket";

const port = 5000;
const server = app.listen(port, () => {
  console.log("server is listening on " + port);
});

initSocket(server);

export default server;