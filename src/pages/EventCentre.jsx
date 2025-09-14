import React, { useState } from "react";
import { MapPin, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FilterBar from "@/components/FilterBar"; // ✅ shared FilterBar
import { venues } from "../data/venue"; // ✅ shared data
import Pagination from "@/components/Pagination.jsx"; // ✅ reusable pagination

const EventCentre = () => {
  const navigate = useNavigate();

  // ✅ filter states
  const [location, setLocation] = useState("");
  const [facility, setFacility] = useState("");
  const [purpose, setPurpose] = useState("");
  const [priceRange, setPriceRange] = useState("");

  // ✅ pagination
  const [currentPage, setCurrentPage] = useState(1);
  const venuesPerPage = 6;

  // ✅ all events from venue.js
  let events = venues.events || [];

  // ✅ apply filters
  if (location) {
    events = events.filter((v) =>
      v.address.toLowerCase().includes(location.toLowerCase())
    );
  }
  if (facility) {
    events = events.filter((v) => v.facility === facility);
  }
  if (purpose) {
    events = events.filter((v) => v.purpose === purpose);
  }
  if (priceRange) {
    const [min, max] = priceRange.includes("+")
      ? [parseInt(priceRange), Infinity]
      : priceRange.split("-").map(Number);

    events = events.filter((v) => v.price >= min && v.price <= max);
  }

  // ✅ paginate
  const indexOfLast = currentPage * venuesPerPage;
  const indexOfFirst = indexOfLast - venuesPerPage;
  const currentVenues = events.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(events.length / venuesPerPage);

  return (
    <>
      {/* ✅ FilterBar Component */}
      <FilterBar
        onSearch={(filters) => {
          setLocation(filters.location);
          setFacility(filters.facility);
          setPurpose(filters.purpose);
          setPriceRange(filters.priceRange);
          setCurrentPage(1); // reset to first page
        }}
      />

      {/* Event Centres Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#521502] mb-2">
            Event Centres
          </h2>
          <p className="text-gray-600 mb-8">
            Checkout the available event centres currently in Oyo state
            generally here.
          </p>

          {/* ✅ Empty State */}
          {events.length === 0 ? (
            <p className="text-gray-500 italic">
              No event centres found. Try adjusting filters.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {currentVenues.map((venue) => (
                  <div
                    key={venue.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                  >
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-56 object-cover rounded-lg"
                    />
                    <div className="p-4 text-left">
                      <h3 className="font-bold text-xl text-[#521502] mb-1">
                        {venue.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">{venue.desc}</p>

                      <div className="flex items-center text-gray-600 text-sm mb-2">
                        <MapPin className="w-4 h-4 text-[#521502] mr-2" />
                        {venue.address}
                      </div>

                      <div className="flex items-center mb-2">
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

                      {/* Action Buttons */}
                      <div className="flex space-x-2">
                        <button
                          onClick={() => navigate(`/booking/event/${venue.id}`)}
                          className="bg-[#521502] text-white px-4 py-2 rounded hover:bg-[#3e0f01] transition"
                        >
                          Reserve
                        </button>
                        <button
                          onClick={() => navigate(`/details/event/${venue.id}`)}
                          className="border border-[#521502] text-[#521502] px-4 py-2 rounded hover:bg-[#521502] hover:text-white transition"
                        >
                          Full Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ✅ Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => setCurrentPage(page)}
              />
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default EventCentre;
