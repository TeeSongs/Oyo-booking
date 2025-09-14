import { useState } from "react";
import { venues } from "../data/venue.js";
import Pagination from "@/components/Pagination.jsx"; 
import VenueCard from "@/components/VenueCard.jsx"; // ✅ reusable

export default function TopRatedVenues() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const allVenues = [...venues.hotels, ...venues.events, ...venues.openSpaces];
  const totalPages = Math.ceil(allVenues.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentVenues = allVenues.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#521502] mb-2">
          Top Rated Venues
        </h2>
        <p className="text-gray-600 mb-12">
          Checkout the most visited/top rated venues according to our client’s ratings here.
        </p>

        {/* ✅ Venues Grid using VenueCard */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {currentVenues.map((venue) => (
            <VenueCard key={`${venue.type}-${venue.id}`} venue={venue} />
          ))}
        </div>

        {/* ✅ Reusable Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
}
