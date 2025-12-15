import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { BankProvider } from './context/BankContext';

// Components
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import DepositWithdraw from './components/DepositWithdraw';
import TransactionHistory from './components/TransactionHistory';

// Layout สำหรับหน้าที่ Login แล้ว
const AppLayout = () => (
  <div className="container-fluid ps-0">
    <div className="row g-0 flex-nowrap">
      <div className="col-auto col-md-3 col-xl-2 px-0 bg-dark">
        <Sidebar />
      </div>
      <div className="col px-0" style={{ height: '100vh', overflowY: 'auto' }}>
        <Outlet /> 
      </div>
    </div>
  </div>
);

// ตัวตรวจสอบการ Login
const PrivateRoute = () => {
  const { user } = useContext(AuthContext);
  return user ? <AppLayout /> : <Navigate to="/" />;
};

function App() {
  return (
    <AuthProvider>
      <BankProvider>
        <BrowserRouter>
          <Routes>
            {/* หน้า Login (ถ้า Login แล้วให้เด้งไปหน้า deposit-withdraw) */}
            <Route path="/" element={
              <AuthContext.Consumer>
                {({ user }) => user ? <Navigate to="/deposit-withdraw" /> : <Login />}
              </AuthContext.Consumer>
            } />

            {/* หน้าที่ต้อง Login */}
            <Route element={<PrivateRoute />}>
              <Route path="/deposit-withdraw" element={<DepositWithdraw />} />
              <Route path="/history" element={<TransactionHistory />} />
            </Route>
            
            {/* กรณีพิมพ์ URL มั่ว */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </BankProvider>
    </AuthProvider>
  );
}

export default App;