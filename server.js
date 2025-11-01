import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static("public")); // frontend 

io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  socket.on("signal", (data) => {
    io.to(data.target).emit("signal", { sender: socket.id, signal: data.signal });
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

server.listen(3000, () => console.log("Server running on http://localhost:3000"));
