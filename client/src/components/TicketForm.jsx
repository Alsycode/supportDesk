import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const TicketForm = () => {
  const [issue, setIssue] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/tickets', { issue }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      .then(() => navigate('/dashboard'))
      .catch((error) => console.error('Ticket creation failed', error));
  };

  return (
    <div className="max-w-md mx-auto mt-6">
      <form onSubmit={handleSubmit} className="bg-light-gray dark:bg-dark-gray p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Create Ticket</h2>
        <textarea
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          placeholder="Describe your issue"
          className="w-full p-2 mb-4 border rounded"
          rows="4"
        />
        <button type="submit" className="w-full bg-primary text-white p-2 rounded hover:bg-primary-dark">
          Submit Ticket
        </button>
      </form>
    </div>
  );
};

export default TicketForm;