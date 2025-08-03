import { Outlet, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/authContext';
import TicketDashboard from './TicketDashboard';

const Layout = () => {
  const { logout, theme } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={`min-h-screen flex flex-col ${theme === 'dark' ? 'dark' : ''}`}>
      <header className="bg-primary  p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Support Desk</h1>
        <div className="space-x-4">
          <ThemeToggle />
          <button onClick={handleLogout} className="bg-primary  p-2 rounded hover:bg-primary-dark">
            Logout
          </button>
        </div>
      </header>
      <main className="flex-1 p-4">
        {/* <Outlet /> */}<TicketDashboard/>

      
      </main>
    </div>
  );
};

export default Layout;