const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const socketio = require('socket.io');

const serverConfig = require('./config/server-config');
const dbConfig = require('./config/db-config');
const initSocket = require('./sockets/chatSockets');

const app = express();

app.use(express.static('public'));

const server = app.listen(serverConfig.PORT, async () => {
  console.log(`Server Started on ${serverConfig.PORT}`);
  await dbConfig();
});

const io = socketio(server);

initSocket(io);
