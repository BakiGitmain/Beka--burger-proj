import { io } from "socket.io-client";

export const socket = io("http://192.168.1.4:3000", {
  transports: ["websocket"], // 🔥 important for mobile
});