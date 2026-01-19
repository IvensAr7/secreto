const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  const userId = "Usuário " + Math.floor(Math.random() * 1000);

  socket.on("message", (msg) => {
    io.emit("message", {
      user: userId,
      text: msg
    });
  });
});

server.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
