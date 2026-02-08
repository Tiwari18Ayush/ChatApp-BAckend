// sockets/chatSockets.js
const Message = require('../models/message-model');

function initSocket(io) {

  io.on("connection", (socket) => {
    console.log(`user with ${socket.id} connected`);

   // JOIN ROOM
   socket.on("joinRoom", async ({ username, room }) => {
  socket.username = username;
  socket.room = room;

  socket.join(room);

  const oldMessages = await Message
    .find({ room })
    .sort({ createdAt: 1 })
    .limit(50);

  socket.emit("history", oldMessages);

  io.to(room).emit("message", {
    username: "System",
    text: `${username} joined the room`
  });
});

    // MESSAGE
    socket.on("message", async (data) => {
  try {
    // 1. Save to DB
    await Message.create({
      username: data.username,
      text: data.text,
      room: socket.room
    });

    // 2. Broadcast
    io.to(socket.room).emit("message", data);

  } catch (err) {
    console.error(err);
  }
});


    // DISCONNECT
    socket.on("disconnect", () => {
      console.log(`User ${socket.id} disconnected`);
    });
  });

}

module.exports = initSocket;
