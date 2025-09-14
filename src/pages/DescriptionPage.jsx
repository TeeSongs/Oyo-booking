import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Star,
  Sofa,
  Users,
  Dumbbell,
  Waves,
  Building2,
  Calendar,
  Car,
  Shield,
  Volume2,
} from "lucide-react";
import { venues } from "../data/venue";

const DescriptionPage = () => {
  const { type, id } = useParams();

  let venue;

  // normalize type (so "hotels" or "hotel" both work)
  const normalizedType = type?.toLowerCase();

  if (normalizedType === "hotel" || normalizedType === "hotels") {
    venue = venues.hotels.find((h) => h.id === parseInt(id));
  }
  if (normalizedType === "event" || normalizedType === "events") {
    venue = venues.events.find((e) => e.id === parseInt(id));
  }
  if (normalizedType === "open-space" || normalizedType === "open-spaces") {
    venue = venues.openSpaces.find((o) => o.id === parseInt(id));
  }

  if (!venue) {
    return <h2 className="text-center text-red-500 mt-20">Venue not found!</h2>;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative">
        <img
          src={venue.image}
          alt={venue.name}
          className="w-full h-[450px] object-cover rounded-b-3xl"
        />
        <Link to={`/booking/${venue.type}/${venue.id}`}>
          <button className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#4A1F0F] text-white px-8 py-3 rounded shadow-lg">
            Book Now
          </button>
        </Link>
      </div>

      {/* Venue Info */}
      <div className="text-center py-6">
        <h2 className="text-4xl font-bold text-[#4A1F0F]">{venue.name}</h2>
        <p className="flex items-center justify-center gap-2 text-gray-600 mt-3">
          <MapPin className="w-5 h-5 text-[#4A1F0F]" /> {venue.address}
        </p>
        <div className="flex justify-center mt-3 gap-2 text-gray-700">
          <Star className="w-5 h-5 text-yellow-500" />
          <span className="font-medium">{venue.rating}</span>
          <span className="text-sm text-gray-500">
            ({venue.reviews || "0"} reviews)
          </span>
        </div>
      </div>

      {/* Highlights / Details */}
      <div className="px-6 py-6 text-center">
        <h3 className="text-2xl font-bold text-[#4A1F0F]">
          {venue.type === "hotel" && "Highlights"}
          {venue.type === "event" && "Event Centre Details"}
          {venue.type === "open-space" && "Open Space Details"}
        </h3>

        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          {venue.type === "hotel" && (
            <>
              <div className="bg-gray-100 px-6 py-3 rounded-lg flex items-center gap-2">
                <Sofa /> Lounge & Bar
              </div>
              <div className="bg-gray-100 px-6 py-3 rounded-lg flex items-center gap-2">
                <Users /> Conference Room
              </div>
              <div className="bg-gray-100 px-6 py-3 rounded-lg flex items-center gap-2">
                <Waves /> Club & Pool
              </div>
              <div className="bg-gray-100 px-6 py-3 rounded-lg flex items-center gap-2">
                <Dumbbell /> Spa & Gym
              </div>
            </>
          )}

          {venue.type === "event" && (
            <>
              <div className="bg-gray-100 px-6 py-3 rounded-lg flex items-center gap-2">
                <Building2 /> Large Capacity
              </div>
              <div className="bg-gray-100 px-6 py-3 rounded-lg flex items-center gap-2">
                <Calendar /> Weddings & Parties
              </div>
              <div className="bg-gray-100 px-6 py-3 rounded-lg flex items-center gap-2">
                <Car /> Parking Space
              </div>
            </>
          )}

          {venue.type === "open-space" && (
            <div className="bg-gray-100 p-6 rounded-lg max-w-2xl mx-auto text-gray-700">
              <p>
                <strong>Price:</strong> {venue.price}
              </p>
              <p>
                <strong>Capacity:</strong> {venue.capacity}
              </p>
              {venue.facilities && venue.facilities.length > 0 && (
                <>
                  <p className="mt-4 font-semibold">Facilities:</p>
                  <ul className="list-disc text-left max-w-md mx-auto mt-2">
                    {venue.facilities.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        {f === "Parking" && (
                          <Car className="w-4 h-4 text-[#4A1F0F]" />
                        )}
                        {f === "Security" && (
                          <Shield className="w-4 h-4 text-[#4A1F0F]" />
                        )}
                        {f === "Sound System" && (
                          <Volume2 className="w-4 h-4 text-[#4A1F0F]" />
                        )}
                        {f}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* More Pictures */}
      {venue.pictures && venue.pictures.length > 0 && (
        <div className="px-6 py-6 text-center">
          <h3 className="text-2xl font-bold text-[#4A1F0F] mb-6">
            More Pictures
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {venue.pictures.map((pic, i) => (
              <img
                key={i}
                src={pic}
                alt={`${venue.name} ${i + 1}`}
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
            ))}
          </div>
        </div>
      )}

      {/* Full Description */}
      <div className="px-6 py-8 text-center">
        <h3 className="text-2xl font-bold text-[#4A1F0F] mb-4">
          Full Description
        </h3>
        <div className="bg-white p-6 rounded-lg max-w-2xl mx-auto text-gray-700 shadow-md">
          <p>{venue.desc}</p>
        </div>
      </div>

      {/* Book Button */}
      <div className="text-center py-10">
        <Link to={`/booking/${venue.type}/${venue.id}`}>
          <button className="bg-[#4A1F0F] text-white px-10 py-3 rounded shadow-lg">
            Book Now
          </button>
        </Link>
      </div>
    </div>
  );
};

export default DescriptionPage;
