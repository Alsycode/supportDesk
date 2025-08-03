import { Route, Routes, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { AuthProvider } from './context/authContext';

const App = () => (
  <AuthProvider>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard/*" element={<Layout><Dashboard /></Layout>} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  </AuthProvider>
);

export default App;