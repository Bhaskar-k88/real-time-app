import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// create server
const server = http.createServer(app);

// socket setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// socket connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // 🔹 join a room (document)
  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);
  });

  // 🔹 send changes to specific room
  socket.on("send_changes", ({ roomId, content }) => {
    socket.to(roomId).emit("receive_changes", content);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
// test route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// start server
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});