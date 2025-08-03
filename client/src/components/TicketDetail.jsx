import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const TicketDetail = () => {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('New');

  useEffect(() => {
    axios.get(`http://localhost:5000/tickets/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then((res) => {
        setTicket(res.data);
        setStatus(res.data.status);
        setMessages(res.data.messages || []);
      })
      .catch((error) => console.error('Failed to fetch ticket', error));
    socket.emit('joinTicket', id);
    socket.on('newMessage', (msg) => setMessages((prev) => [...prev, msg]));
    return () => socket.off('newMessage');
  }, [id]);

  const handleSendMessage = () => {
    if (!message) return;
    const user = JSON.parse(localStorage.getItem('user'));
    const msg = { ticketId: id, userId: user._id, userName: user.name, text: message };
    axios.post('http://localhost:5000/tickets/:id/messages', msg, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then(() => setMessage(''))
      .catch((error) => console.error('Failed to send message', error));
  };

  const handleUpdateStatus = () => {
    axios.put(`http://localhost:5000/tickets/${id}`, { status }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then(() => setTicket({ ...ticket, status }))
      .catch((error) => console.error('Failed to update status', error));
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Ticket #{id}</h2>
      <p>{ticket?.issue}</p>
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="mt-4 p-2 border rounded">
        <option value="New">New</option>
        <option value="Pending">Pending</option>
        <option value="Resolved">Resolved</option>
      </select>
      <button onClick={handleUpdateStatus} className="mt-2 bg-primary text-white p-2 rounded hover:bg-primary-dark">
        Update Status
      </button>
      <div className="mt-4 h-40 overflow-y-auto bg-light-gray dark:bg-dark-gray p-2 rounded">
        {messages.map((msg, i) => (
          <div key={i} className="mb-2">
            <strong>{msg.senderName}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full p-2 mt-2 border rounded"
        placeholder="Type a message"
      />
      <button onClick={handleSendMessage} className="mt-2 bg-primary text-white p-2 rounded hover:bg-primary-dark">
        Send
      </button>
    </div>
  );
};

export default TicketDetail;