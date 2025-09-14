import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import { venues } from "../data/venue.js";

const PayNowPage = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();

  // Step 1: pick correct list
  let list = [];
  if (type === "hotel") list = venues.hotels;
  if (type === "event") list = venues.events;
  if (type === "open-space") list = venues.openSpaces;

  // Step 2: search inside that list
  const venue = list.find((v) => v.id === parseInt(id));

  if (!venue) {
    return <h2 className="p-10 text-red-500">Venue not found!</h2>;
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] flex flex-col">
      {/* Hero Image */}
      <section className="flex justify-center py-6">
        <img
          src={venue.image}
          alt={venue.name}
          className="rounded-xl w-[80%] shadow-md"
        />
      </section>

      {/* Venue Info */}
      <section className="text-center py-4">
        <h2 className="text-2xl font-bold text-[#4A1E0C]">{venue.name}</h2>
        <div className="flex justify-center items-center mt-2 text-gray-600 gap-2">
          <MapPin size={18} className="text-[#4A1E0C]" />
          <p>{venue.address}</p>
        </div>
        <div className="flex justify-center items-center gap-2 mt-2">
          <Star className="text-[#4A1E0C]" fill="#4A1E0C" />
          <span>{venue.rating} ⭐</span>
        </div>
      </section>

      {/* Payment Gateway */}
      <section className="bg-[#F3F2F2] text-center py-10">
        <h3 className="text-xl font-semibold text-[#4A1E0C]">
          Payment Gateway
        </h3>
        <button
  onClick={() => navigate("/payment")}
  className="mt-6 px-6 py-2 bg-[#4A1E0C] text-white rounded-md shadow hover:bg-[#3a1609]">
  Pay Now
</button>

      </section>
    </div>
  );
};

export default PayNowPage;
