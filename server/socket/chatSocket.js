const Message = require('../models/Message');

const chatSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join', async ({ code }) => {
      socket.join('chat-room');
      socket.code = code;
      socket.senderName = `User-${code.slice(0, 3)}`;

      // Get unread messages for this user
      const unreadMessages = await Message.find({
        readBy: { $ne: code },
      }).sort({ timestamp: 1 });

      // Mark messages as read by this user
      if (unreadMessages.length > 0) {
        await Message.updateMany(
          { _id: { $in: unreadMessages.map(m => m._id) }, readBy: { $ne: code } },
          { $addToSet: { readBy: code } }
        );
      }

      socket.emit('unreadMessages', unreadMessages);
      socket.emit('userJoined', { code, senderName: socket.senderName });
    });

    socket.on('message', async (data) => {
      const message = new Message({
        content: data.content,
        senderCode: socket.code,
        senderName: socket.senderName,
      });

      await message.save();
      io.to('chat-room').emit('newMessage', message);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = chatSocket;