import { io } from "socket.io-client";

export const socket = io("http://192.168.1.9:3000", {
  transports: ["websocket"],
});