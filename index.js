const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

io.on("connection", (socket) => {
  const user = "Usuário " + Math.floor(Math.random() * 1000);

  socket.on("msg", (msg) => {
    io.emit("msg", { user, msg });
  });
});

server.listen(3000);
