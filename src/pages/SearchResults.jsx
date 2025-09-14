import { useLocation, Link } from "react-router-dom";
import { venues } from "../data/venue.js";
import { MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

function SearchResults() {
  const locationHook = useLocation();

  // Read query parameters
  const query = new URLSearchParams(locationHook.search);
  const selectedLocation = query.get("location")?.toLowerCase() || "";
  const selectedFacility = query.get("facility")?.toLowerCase() || "";
  const selectedPurpose = query.get("purpose")?.toLowerCase() || "";
  const selectedPriceRange = query.get("priceRange") || "";

  // Flatten all venues into a single array with type info
  const allVenues = [
    ...venues.hotels.map(h => ({ ...h, type: "hotel" })),
    ...venues.events.map(e => ({ ...e, type: "event" })),
    ...venues.openSpaces.map(o => ({ ...o, type: "open-space" }))
  ];

  // ✅ Helper to check price range
  const isWithinRange = (price, range) => {
    if (!price || !range) return true;

    if (range.includes("+")) {
      const min = parseInt(range.replace("+", ""));
      return price >= min * 1000;
    }

    const [min, max] = range.split("-").map(n => parseInt(n));
    return price >= min * 1000 && price <= max * 1000;
  };

  // Filter venues based on query
  const filteredVenues = allVenues.filter(v => {
    const matchesLocation = selectedLocation
      ? v.address?.toLowerCase().includes(selectedLocation)
      : true;

    const matchesFacility = selectedFacility
      ? v.type === selectedFacility ||
        v.name.toLowerCase().includes(selectedFacility) ||
        v.facility?.toLowerCase().includes(selectedFacility)
      : true;

    const matchesPurpose = selectedPurpose
      ? v.purpose?.toLowerCase() === selectedPurpose
      : true;

    const matchesPrice = selectedPriceRange
      ? v.type === "hotel"
        ? v.rooms?.some(room => isWithinRange(room.price, selectedPriceRange))
        : v.priceRange === selectedPriceRange
      : true;

    return matchesLocation && matchesFacility && matchesPurpose && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h2 className="text-3xl font-bold text-[#4A1F0F] mb-6 text-center">
        Search Results
      </h2>

      {filteredVenues.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">
          No results found. Try adjusting your search criteria.
        </p>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVenues.map(venue => (
            <div
              key={venue.id}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200"
            >
              <img
                src={venue.image}
                alt={venue.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-[#4A1F0F]">{venue.name}</h3>
                <p className="text-gray-600 flex items-center gap-1 mt-1">
                  <MapPin size={14} /> {venue.address}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span>{venue.rating || 0} ({venue.reviews || 0} reviews)</span>
                </div>

                <div className="flex gap-2 mt-4">
                  <Link to={`/booking/${venue.type}/${venue.id}`}>
                    <Button className="bg-[#521502] text-white text-xs hover:bg-[#3a0e01]">
                      View Details
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="border-[#521502] text-[#521502] text-xs"
                    onClick={() => alert("Report error clicked")}
                  >
                    Report Error
                  </Button>
                </div>

                {/* Show available prices for hotels */}
                {venue.type === "hotel" && venue.rooms && (
                  <div className="mt-2 text-sm text-gray-500">
                    Available Prices:{" "}
                    {venue.rooms.map(r => `₦${r.price.toLocaleString()}`).join(", ")}
                  </div>
                )}

                {/* Show price for event centers / open spaces */}
                {venue.type !== "hotel" && venue.priceRange && (
                  <div className="mt-2 text-sm text-gray-500">
                    Price Range: {venue.priceRange}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResults;
