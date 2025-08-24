import React, { useState } from 'react';
import Title from '../components/Title';
import {assets} from '../assets/assets';
import { dummyCarData } from '../assets/assets'; // Import dummy data
import CarCard from '../components/CarCard';     // Import CarCard component

const Cars = () => {
  const [input, setInput] = useState('');

  // Optional: Filter cars by search input (case-insensitive)
  const filteredCars = dummyCarData.filter(car =>
    car.brand.toLowerCase().includes(input.toLowerCase()) ||
    car.model.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col items-center py-20 bg-light max-md:px-4">
        <Title
          title="Available Cars"
          subTitle="Browse our selection of premium vehicles available for your next adventure"
        />

        <div className="flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow">
          <img src={assets.search_icon} alt="" className="w-4.5 h-4.5 mr-2" />
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Search by make, model, or features"
            className="w-full h-full outline-none text-gray-500"
          />
          <img src={assets.filter_icon} alt="" className="w-4.5 h-4.5 ml-2" />
        </div>
      </div>

      {/* Car list section */}
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCars.map(car => (
          <CarCard key={car._id} car={car} />
        ))}
      </div>
    </div>
  );
};

export default Cars;
