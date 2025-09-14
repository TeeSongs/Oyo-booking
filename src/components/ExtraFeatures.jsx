import React from 'react'
import { Map, MousePointerClick, Home } from "lucide-react";

const ExtraFeatures = () => {
  return (
    <section className="bg-white py-12 px-0 md:px-0">
      <div className="max-w-7xl mx-auto w-full">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 px-6 md:px-0">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#4A1E0E] leading-snug">
            Everything you need for a <br /> perfect stay.
          </h2>
          <p className="text-gray-600 mt-4">
            Enjoy the convenience of having all essentials within reach, ensuring a smooth and effortless stay
            with everything you need.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-0 bg-[#F4F3F3]">
          {/* Left side text */}
          <div className="space-y-8 order-2 md:order-1 p-6 md:p-12">
            {/* Trip Details */}
            <div className="flex items-start gap-4">
              <Map className="text-[#4A1E0E] w-7 h-7" />
              <div>
                <h3 className="font-bold text-lg text-[#4A1E0E]">Trip Details</h3>
                <p className="text-gray-600 text-sm">
                  Complete trip information, including destinations, accommodations, activities, and schedule
                  for a well-organized experience.
                </p>
              </div>
            </div>

            {/* Easy Reservations */}
            <div className="flex items-start gap-4">
              <MousePointerClick className="text-[#4A1E0E] w-7 h-7" />
              <div>
                <h3 className="font-bold text-lg text-[#521502]">Easy Reservations</h3>
                <p className="text-[#000000]">
                  Very easy and stress-free way of making reservations that will definitely
                  worth your while.
                </p>
              </div>
            </div>

            {/* Complete home guide */}
            <div className="flex items-start gap-4">
              <Home className="text-[#4A1E0E] w-7 h-7" />
              <div>
                <h3 className="font-bold text-lg text-[#4A1E0E]">Complete home guide</h3>
                <p className="text-gray-600 text-sm">
                  Enjoy the convenience of having all essentials within reach, ensuring a smooth and effortless stay
                  with everything you need readily available.
                </p>
              </div>
            </div>
          </div>

          {/* Right side image */}
          <div className="order-1 md:order-2 w-full h-full">
            <img
              src="/OyoPhotos/Rectangle 179.png"
              alt="Person enjoying camping"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExtraFeatures