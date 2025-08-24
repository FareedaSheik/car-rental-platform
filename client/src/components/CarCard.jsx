import React from 'react';
import { assets } from '../assets/assets';
import {useNavigate} from 'react-router-dom';

const CarCard = ({ car }) => {
  // Use fixed price 300 or fallback to car.pricePerDay
  const price = car.pricePerDay || 300;
  const currency = import.meta.env.VITE_CURRENCY || '$';
  const navigate=useNavigate()

  return (
    <div onClick={()=>{navigate(`/car-details/${car._id}`);scrollTo(0,0)}} 
      className="group rounded-xl overflow-hidden shadow-lg hover:-translate-y-1
        transition-all duration-500 cursor-pointer bg-white flex flex-col"
    >
      {/* Image Section */}
      <div className="relative h-[200px] w-full overflow-hidden">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Always show "Available Now" badge */}
        <p className="absolute top-4 left-4 bg-primary/90 text-white text-xs px-2.5 py-1 rounded-full">
          Available now
        </p>

        {/* Price overlay fixed to $300/day */}
        <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-2 rounded-lg">
          <span className="font-semibold">
            {currency}{price}
          </span>
          <span className="text-sm text-white/80"> / day</span>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-lg font-medium">{car.brand} {car.model}</h3>
          <p className="text-muted-foreground text-sm">
            {car.category} • {car.year}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-y-2 text-gray-600 text-sm">
          <div className="flex items-center gap-2">
            <img src={assets.users_icon} alt="" className="h-4" />
            <span>{car.seating_capacity} Seats</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={assets.fuel_icon} alt="" className="h-4" />
            <span>{car.fuel_type}</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={assets.car_icon} alt="" className="h-4" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={assets.location_icon} alt="" className="h-4" />
            <span>{car.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
