import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/authContext';

const TicketDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const { user } = useAuth();
console.log("userrrrrrr",user)
 useEffect(() => {
  // wait for user to be loaded

  axios.get(`http://localhost:5000/tickets?status=${statusFilter === 'all' ? '' : statusFilter}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  })
  .then((res) => {
    if (user.role === 'admin') {
      setTickets(res.data);
    } else {
      setTickets(res.data.filter(t => t.userId === user._id));
    }
  })
  .catch(error => console.error('Failed to fetch tickets', error));

}, [statusFilter, user]);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">My Tickets</h2>
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="mb-4 p-2 border rounded"
      >
        <option value="all">All</option>
        <option value="New">New</option>
        <option value="Pending">Pending</option>
        <option value="Resolved">Resolved</option>
      </select>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tickets.map((ticket) => (
          <div key={ticket._id} className="bg-light-gray dark:bg-dark-gray p-4 rounded-lg shadow">
            <h3 className="font-semibold">Ticket #{ticket._id}</h3>
            <p className="text-sm">{ticket.issue}</p>
            <p className="text-xs mt-2">Status: {ticket.status}</p>
          </div>
        ))}
      </div>
      {user.role === 'admin' && (
        <p className="mt-4">New: {tickets.filter(t => t.status === 'New').length}, Pending: {tickets.filter(t => t.status === 'Pending').length}, Resolved: {tickets.filter(t => t.status === 'Resolved').length}</p>
      )}
    </div>
  );
};

export default TicketDashboard;