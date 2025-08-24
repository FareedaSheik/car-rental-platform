import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Import your pages/components here
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import Cars from './pages/Cars';
import MyBookings from './pages/MyBookings';

import Layout from './pages/Owner/Layout';
import Dashboard from './pages/Owner/Dashboard';
import AddCar from './pages/Owner/AddCar';
import ManageCars from './pages/Owner/Managecars';
import ManageBookings from './pages/Owner/ManageBookings';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './components/Owner/Login';

import { Toaster } from 'react-hot-toast';
import { useAppContext } from './context/AppContent';

const App = () => {
  const location = useLocation();
  const { showLogin } = useAppContext();

  const isOwnerPath = location.pathname.startsWith('/owner');

  return (
    <>
      <Toaster />

      {showLogin && <Login />}

      {!isOwnerPath && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/car-details/:id" element={<CarDetails />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        <Route path="/owner" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-car" element={<AddCar />} />
          <Route path="manage-cars" element={<ManageCars />} />
          <Route path="manage-bookings" element={<ManageBookings />} />
        </Route>
      </Routes>

      {!isOwnerPath && <Footer />}
    </>
  );
};

export default App;
