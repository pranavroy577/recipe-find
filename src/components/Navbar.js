import React from 'react';
import { useSelector } from 'react-redux';

function Navbar() {
  const role = useSelector(state => state.user.role);

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">🍽️ Recipe Manager</span>
      <span className="text-light">Role: {role}</span>
    </nav>
  );
}

export default Navbar;