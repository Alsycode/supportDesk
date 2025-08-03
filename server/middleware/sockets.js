const setupSocket = (io) => {
  io.on('connection', (socket) => {
    socket.on('joinTicket', (ticketId) => socket.join(ticketId));
    socket.on('sendMessage', async ({ ticketId, userId, userName, text }) => {
      const message = { senderId: userId, senderName, text, timestamp: new Date() };
      await Ticket.findByIdAndUpdate(ticketId, { $push: { messages: message } });
      io.to(ticketId).emit('newMessage', message);
    });
  });
};

module.exports = { setupSocket };