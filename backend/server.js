import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
  transports: ["websocket"], // 👈 optional
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // receive message
  socket.on("send_message", (data) => {
    console.log(data);
    io.emit("receive_message", data); // send to all users
  });

    // JOIN ROOM
  socket.on("join_room", (room) => {
    socket.join(room);
    console.log(`User joined room: ${room}`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(3001, () => {
  console.log("Server running on port 3001");
});