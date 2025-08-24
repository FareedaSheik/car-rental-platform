import React, { useEffect, useState } from 'react';
import { assets, dummyDashboardData } from '../../assets/assets';
import Title from '../../components/Owner/Title';

const Dashboard = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$';

  // Initial dashboard data
  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  });

  // Cards info with icons
  const dashboardCards = [
    { title: 'Total Cars', value: data.totalCars, icon: assets.carIconColored },
    { title: 'Total Bookings', value: data.totalBookings, icon: assets.listIconColored },
    { title: 'Pending', value: data.pendingBookings, icon: assets.cautionIconColored },
    { title: 'Confirmed', value: data.completedBookings, icon: assets.carIconColored },
  ];

  // Load dummy data (replace with API call)
  useEffect(() => {
    setData(dummyDashboardData);
  }, []);

  return (
    <div className="px-4 pt-10 md:px-10 flex-1 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <Title
          title="Admin Dashboard"
          subTitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities"
        />
      </div>

      {/* Dashboard summary cards */}
      <div className="w-full max-w-4xl grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8">
        {dashboardCards.map((card, index) => (
          <div
            key={index}
            className="flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor"
          >
            <div>
              <h1 className="text-xs text-gray-500">{card.title}</h1>
              <p className="text-lg font-semibold">{card.value}</p>
            </div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <img src={card.icon} alt={`${card.title} icon`} className="h-4 w-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Recent bookings and monthly revenue */}
      <div className="flex flex-wrap items-start gap-6 mb-8 w-full max-w-4xl">
        {/* Recent bookings */}
        <div className="p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full">
          <h1 className="text-lg font-medium">Recent Bookings</h1>
          <p className="text-gray-500">Latest customer bookings</p>
          {data.recentBookings.length === 0 ? (
            <p className="mt-4 text-sm text-gray-400">No recent bookings available</p>
          ) : (
            data.recentBookings.map((booking, index) => (
              <div key={index} className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                    <img src={assets.listIconColored} alt="Booking icon" className="h-5 w-5" />
                  </div>
                  <div>
                    <p>{booking.car.brand} {booking.car.model}</p>
                    <p className="text-sm text-gray-500">{booking.createdAt.split('T')[0]}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <p className="text-sm text-gray-500">{currency}{booking.price}</p>
                  <p className={`px-3 py-0.5 border border-borderColor rounded-full text-sm ${
                    booking.status === 'confirmed'
                      ? 'text-green-600 border-green-600'
                      : booking.status === 'pending'
                      ? 'text-yellow-600 border-yellow-600'
                      : 'text-gray-600 border-gray-600'
                  }`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Monthly revenue */}
        <div className="p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full md:max-w-xs">
          <h1 className="text-lg font-medium">Monthly Revenue</h1>
          <p className="text-gray-500 mb-4">Total revenue for this month</p>
          <p className="text-3xl mt-6 font-semibold text-primary">{currency}{data.monthlyRevenue}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
