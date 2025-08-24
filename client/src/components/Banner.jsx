import React, { useEffect, useState } from 'react';
import { assets } from '../assets/assets';

const Banner = () => {
  const [animate, setAnimate] = useState(false);
  useEffect(() => setAnimate(true), []);

  return (
    <div
      className={`flex flex-col md:flex-row md:items-start items-center justify-between px-8 md:pl-14 pt-10
        bg-gradient-to-r from-[#0558FE] to-[#A9CFFF] max-w-6xl mx-3 md:mx-auto rounded-2xl overflow-hidden
        transition-transform duration-1000 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className='text-white max-w-xl'>
        <h2 className='text-3xl md:text-4xl font-semibold'>Do You Own a Luxury Car?</h2>
        <p className='mt-2 text-white/90'>Monetize your vehicle effortlessly by listing it on CarRental.</p>
        <p className='mt-2 text-white/90'>We handle insurance, driver verification, and secure payments – earn passive income stress-free.</p>
        <button
          className='px-6 py-2 mt-4 bg-white hover:bg-gray-100 transition-all text-blue-600 font-semibold rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 cursor-pointer'
        >
          List your Car
        </button>
      </div>

      <img
        src={assets.banner_car_image}
        alt="car"
        className='max-h-60 mt-10 md:mt-0 md:ml-8 animate-float transition-transform duration-1000'
      />
    </div>
  );
};

export default Banner;
