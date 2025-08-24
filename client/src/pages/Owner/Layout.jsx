import React from 'react';
import NavbarOwner from '../../components/Owner/NavbarOwner'; // Owner-specific navbar
import Sidebar from '../../components/Owner/Sidebar';          // Sidebar with owner menu
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <NavbarOwner />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4">
          {/* This is where nested routes like Dashboard, AddCar render */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;