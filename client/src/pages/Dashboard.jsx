import { Navigate, Route, Routes } from 'react-router-dom';
import TicketForm from '../components/TicketForm';
import TicketDashboard from '../components/TicketDashboard';
import TicketDetail from '../components/TicketDetail';
import Analytics from '../components/Analytics';
import { useAuth } from '../context/authContext';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;

  return (
    <Routes>
      <Route path="/" element={<TicketDashboard />} />
      <Route path="create" element={<TicketForm />} />
      <Route path=":id" element={<TicketDetail />} />
      <Route path="analytics" element={<Analytics />} />
    </Routes>
  );
};

export default Dashboard;