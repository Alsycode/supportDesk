import { Pie } from 'react-chartjs-2';
import { useEffect, useState } from 'react';
import axios from 'axios';

const Analytics = () => {
  const [stats, setStats] = useState({ New: 0, Pending: 0, Resolved: 0 });

  useEffect(() => {
    axios.get('http://localhost:5000/tickets/stats', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then((res) => {
        const data = res.data.reduce((acc, curr) => ({ ...acc, [curr._id]: curr.count }), {});
        setStats({ New: data.New || 0, Pending: data.Pending || 0, Resolved: data.Resolved || 0 });
      })
      .catch((error) => console.error('Failed to fetch stats', error));
  }, []);

  const data = {
    labels: ['New', 'Pending', 'Resolved'],
    datasets: [{
      data: [stats.New, stats.Pending, stats.Resolved],
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
      borderColor: ['#fff', '#fff', '#fff'],
      borderWidth: 1,
    }],
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Ticket Status Distribution</h2>
      <div className="w-64 h-64 mx-auto">
        <Pie data={data} />
      </div>
    </div>
  );
};

export default Analytics;