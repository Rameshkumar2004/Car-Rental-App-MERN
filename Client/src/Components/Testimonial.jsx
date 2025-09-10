import React from 'react'
import { assets } from '../assets/assets';

const Testimonial = () => {
     const testimonials = [
        { id: 1, name: "Emma Rodriguez", address: "Barcelona, Spain", image: assets.testimonial_image_1, rating: 5, review: "I rented cars from various companies, but the experience with CarRental was exceptonal" },
        { id: 2, name: "Liam Johnson", address: "New York, USA", image:assets.testimonial_image_2, rating: 4, review: "carRental made my trip so much easir. The car was delivery right to my door, and the customer service was fantastic !" },
        { id: 3, name: "Sophia Lee", address: "Seoul, South Korea", image:assets.testimonial_image_1, rating: 5, review: "I highly recommend CarRTental ! Their fleet is amazing, and I always feel like I`m getting the best deal with excellent service." }
    ];


    return (
        <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 pt-20 pb-30">
            <div className="flex flex-col justify-center items-center text-center">
                <h1 className="text-4xl md:text-[40px] font-bold">What Our Customers Says</h1>
                <p className="text-sm md:text-base text-gray-500/90 mt-2 max-w-[696px]">Discover why discerning travelers choose StayVenture for their luxury accommondations around the world.</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-20 mb-10">
                {testimonials.map((testimonial , index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow max-w-xs">
                        <div className="flex items-center gap-3">
                            <img className="w-12 h-12 rounded-full" src={testimonial.image} alt={testimonial.name} />
                            <div>
                                <p className="font-playfair text-xl">{testimonial.name}</p>
                                <p className="text-gray-500">{testimonial.location}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 mt-4">
                            {Array(5).fill(0).map((_, index) => (
                                <img key={index} src={assets.star_icon} alt="star icon" />
                                
                            ))}
                        </div>
                        <p className="text-gray-500 max-w-90 mt-4">"{testimonial.review}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Testimonial
