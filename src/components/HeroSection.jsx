import { useNavigate } from "react-router-dom";
import FilterBar from "@/components/FilterBar"; // ✅ shared filter bar

function HeroSection() {
  const navigate = useNavigate();

  // 🔑 Handle search → redirect with query params
  const handleSearch = (filters) => {
    const queryParams = new URLSearchParams();
    if (filters.location) queryParams.append("location", filters.location);
    if (filters.facility) queryParams.append("facility", filters.facility);
    if (filters.purpose) queryParams.append("purpose", filters.purpose);
    if (filters.priceRange) queryParams.append("priceRange", filters.priceRange);

    navigate(`/search-results?${queryParams.toString()}`);
  };

  return (
    <section className="relative">
      <div
        className="relative h-[70vh] bg-cover bg-center shadow-lg mx-auto w-[95%]"
        style={{
          backgroundImage: "url('/OyoPhotos/pexels-pixabay-258154 1.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Find The Ideal Space For Vacations or Events.
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Search through our diverse vacation rental listings to find the
            perfect accommodation that meets your needs.
          </p>

          {/* ✅ Shared FilterBar */}
          <div className="absolute bottom-[-2rem] left-1/2 transform -translate-x-1/2 w-[95%] md:w-[90%] lg:w-[70%]">
            <FilterBar onSearch={handleSearch} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
