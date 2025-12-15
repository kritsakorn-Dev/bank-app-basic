import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useContext(AuthContext);

  return (
    <div className="d-flex flex-column h-100 p-3 text-white bg-dark" style={{ minHeight: '100vh' }}>
      <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
        <span className="fs-4">Bank App</span>
      </a>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <NavLink 
            to="/deposit-withdraw" 
            className={({ isActive }) => `nav-link text-white ${isActive ? 'active' : ''}`}
          >
            ฝาก-ถอนเงิน
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/history" 
            className={({ isActive }) => `nav-link text-white ${isActive ? 'active' : ''}`}
          >
            ประวัติธุรกรรม
          </NavLink>
        </li>
      </ul>
      <hr />
      <div>
        <button onClick={logout} className="btn btn-danger w-100">Logout</button>
      </div>
    </div>
  );
};

export default Sidebar;