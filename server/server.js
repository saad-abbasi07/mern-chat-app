const express = require('express');
const cors = require('cors');  // <-- ADD THIS LINE
const mongoose = require('mongoose');
const http = require('http');
const socketIo = require('socket.io');
const socketHandler = require('./socket');
require('dotenv').config();

const app = express();

app.use(cors());           // <-- ADD THIS LINE
app.use(express.json());   // Parse JSON bodies

const server = http.createServer(app);

const io = socketIo(server, {
    cors: { origin: '*' }  // This is already good for socket.io
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/message', require('./routes/messageRoutes'));
app.use('/api/chats', require('./routes/chatRoutes'));

// Socket
socketHandler(io);

// Start server
server.listen(process.env.PORT || 5000, () => {
    console.log("Server running on port " + (process.env.PORT || 5000));
});
