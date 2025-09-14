import { MapPin, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function VenueCard({ venue }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={venue.image}
        alt={venue.name}
        className="w-full h-64 object-cover rounded-xl"
      />
      <div className="p-6 text-left">
        <h3 className="font-bold text-xl text-[#521502] mb-2">{venue.name}</h3>
        {venue.desc && (
          <p className="text-gray-600 text-sm mb-4">{venue.desc}</p>
        )}

        <div className="flex items-center text-gray-600 text-sm mb-2">
          <MapPin className="w-4 h-4 text-[#521502] mr-2" />
          {venue.address}
        </div>

        <div className="flex items-center mb-4">
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              className={`w-4 h-4 mr-1 ${
                index < venue.rating
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => navigate(`/booking/${venue.type}/${venue.id}`)}
            className="bg-[#521502] text-white px-4 py-2 rounded hover:bg-[#3e0f01] transition"
          >
            Reserve
          </button>

          <button
            onClick={() => navigate(`/details/${venue.type}/${venue.id}`)}
            className="border border-[#521502] text-[#521502] px-4 py-2 rounded hover:bg-[#521502] hover:text-white transition"
          >
            Full Details
          </button>
        </div>
      </div>
    </div>
  );
}
