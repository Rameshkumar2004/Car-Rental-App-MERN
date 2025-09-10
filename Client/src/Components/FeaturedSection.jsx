import React from 'react';
import { assets, dummyCarData } from '../assets/assets';
import CarCard from './CarCard';
import { useNavigate } from 'react-router-dom';
// import Title from './Title' // Uncomment if you actually have a Title component

const FeaturedSection = () => {
  const navigate = useNavigate();

  return (
    <div className='flex flex-col items-center py-14 px-6 md:px-16 lg:px-24 xl:px-32'>
      <div className="text-center">
        <h2 className="text-2xl font-bold">Feature Vehicles</h2>
        <p className="text-gray-600">
          Explore our selection of premium vehicles available for your next adventure.
        </p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16'>
        {dummyCarData.slice(0, 6).map((car) => (
          <div key={car._id}>
            <CarCard car={car} />
          </div>
        ))}
      </div>

      <button
        onClick={() => {
          navigate('/cars');
          window.scrollTo(0, 0);
        }}
        className='flex items-center justify-center gap-2 px-6 py-2 border border-borderColor hover:bg-gray-50 rounded-md mt-16 cursor-pointer'
      >
        Explore all cars <img src={assets.arrow_icon} alt="arrow" />
      </button>
    </div>
  );
};

export default FeaturedSection;
