let onlineUsers = new Map();

function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("add-user", (userId) => {
      onlineUsers.set(userId, socket.id);
    });

    socket.on("send-msg", ({ to, from, text }) => {
      const targetSocket = onlineUsers.get(to);
      if (targetSocket) {
        socket.to(targetSocket).emit("msg-receive", { from, text });
      }
    });

    socket.on("disconnect", () => {
      [...onlineUsers.entries()].forEach(([uid, sid]) => {
        if (sid === socket.id) onlineUsers.delete(uid);
      });
    });
  });
}

module.exports = socketHandler;
