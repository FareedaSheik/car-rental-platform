import React, { useEffect, useState } from 'react';
import { dummyCarData, assets } from '../../assets/assets';
import Title from '../../components/Owner/Title';

const ManageCars = () => {
  const [cars, setCars] = useState([]);
  const currency = '$'; // Change to env variable if needed

  const fetchOwnerCars = async () => {
    setCars(dummyCarData);
  };

  useEffect(() => {
    fetchOwnerCars();
  }, []);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <Title
        title="Manage Cars"
        subtitle="View all listed cars, update their details, or remove them from the booking platform."
      />

      <div className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Category</th>
              <th className="p-3 font-medium">Price</th>
              <th className="p-3 font-medium max-md:hidden">Status</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car, index) => (
              <tr key={index} className="border-t border-borderColor">
                <td className="p-3 flex items-center gap-3">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="h-12 w-12 aspect-square rounded-md object-cover"
                  />
                  <div className="max-md:hidden">
                    <p className="font-medium">{car.brand}</p>
                    <p className="text-xs text-gray-500">{car.seating_capacity} seats</p>
                    <p className="text-xs text-gray-500">{car.transmission}</p>
                  </div>
                </td>
                <td className="p-3 max-md:hidden">{car.category}</td>
                <td className="p-3">
                  <span className="font-semibold text-gray-900">
                    {currency}
                    {car.pricePerDay}
                  </span>
                  /day
                </td>
                <td className="p-3 max-md:hidden">
                  <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-500">
                    Available
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-5">
                    <img
                      src={assets.eye_close_icon}
                      alt="Hide car"
                      className="cursor-pointer w-7 h-7"
                      title="Hide car"
                    />
                    <img
                      src={assets.edit_icon}
                      alt="Edit car"
                      className="cursor-pointer w-7 h-7"
                      title="Edit car"
                    />
                    <img
                      src={assets.delete_icon}
                      alt="Delete car"
                      className="cursor-pointer w-7 h-7"
                      title="Delete car"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCars;
