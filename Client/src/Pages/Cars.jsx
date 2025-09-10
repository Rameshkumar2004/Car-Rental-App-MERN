import React, { useState } from 'react'
import { assets, dummyCarData } from '../assets/assets'
import CarCard from '../Components/CarCard'


const Cars = () => {

  const [input, setInput]=useState()
  return (
    <div>

      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <h2 className="text-2xl font-bold">Available Cars</h2>
        <p className="text-gray-600">
          Browse our selection of premium vehicles available for you next adventure.
        </p>

        <div className='flex items-center bg-white px-4 mt-6 max-w-lg w-full h-12 rounded-full shadow'>
          <img src={assets.search_icon} alt="" className='w-4.5 h-4.5 mr-2' />
          <input onClick={(e)=>setInput(e.target.value)} value={input} type="text" placeholder='Search by make  model, or features' className='w-full h-full outline-none text-gray-500' />
          <img src={assets.filter_icon} alt="" className='"w-4.5 h-4.5 ml-2"' />

        </div>
      </div>

      <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>Showing {dummyCarData.length} Cars</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {dummyCarData.map((car, index)=>(
            <div key={index}>
              <CarCard car={car}/>
            </div>
          ))}
        </div>

      </div>
      
    </div>
  )
}

export default Cars
