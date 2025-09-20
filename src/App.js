import React from 'react';
import Navbar from './components/Navbar';
import RoleSwitcher from './components/RoleSwitcher';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import { useSelector } from 'react-redux';

function App() {
  const role = useSelector(state => state.user.role);

  return (
    <div className="App">
      <Navbar />
      <RoleSwitcher />
      {role === 'admin' ? <AdminDashboard /> : <UserDashboard />}
    </div>
  );
}

export default App;