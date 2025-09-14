import React, { useState } from "react";
import { MapPin, Building2, Target, DollarSign } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const FilterBar = ({ onSearch }) => {
  const [tempLocation, setTempLocation] = useState("");
  const [tempFacility, setTempFacility] = useState("");
  const [tempPurpose, setTempPurpose] = useState("");
  const [tempPriceRange, setTempPriceRange] = useState("");

  return (
    <div className="bg-gray-50 flex flex-col items-center py-6 px-4">
      <div className="bg-white shadow-md w-full md:w-[90%] lg:w-[80%] xl:w-[60%] flex flex-col md:flex-row md:items-center rounded-lg p-3 gap-3">
        
        {/* Location */}
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-[#521502] w-5 h-5" />
          <Select onValueChange={setTempLocation}>
            <SelectTrigger className="w-full pl-10 pr-3 py-2 border rounded-lg text-[#521502]">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lagos">Lagos</SelectItem>
              <SelectItem value="abuja">Abuja</SelectItem>
              <SelectItem value="ibadan">Ibadan</SelectItem>
              <SelectItem value="ph">Port Harcourt</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Facility */}
        <div className="relative flex-1">
          <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-[#521502] w-5 h-5" />
          <Select onValueChange={setTempFacility}>
            <SelectTrigger className="w-full pl-10 pr-3 py-2 border rounded-lg text-[#521502]">
              <SelectValue placeholder="Facility" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hotel">Hotel</SelectItem>
              <SelectItem value="resort">Resort</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="conference">Conference Hall</SelectItem>
              <SelectItem value="beach">Beach House</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Purpose */}
        <div className="relative flex-1">
          <Target className="absolute left-3 top-1/2 -translate-y-1/2 text-[#521502] w-5 h-5" />
          <Select onValueChange={setTempPurpose}>
            <SelectTrigger className="w-full pl-10 pr-3 py-2 border rounded-lg text-[#521502]">
              <SelectValue placeholder="Purpose" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vacation">Vacation</SelectItem>
              <SelectItem value="business">Business</SelectItem>
              <SelectItem value="event">Event</SelectItem>
              <SelectItem value="retreat">Retreat</SelectItem>
            </SelectContent>
          </Select>
        </div>

       {/* Price Range */}
<div className="relative flex-1">
  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-[#521502] w-5 h-5" />
  <Select onValueChange={setTempPriceRange}>
    <SelectTrigger className="w-full pl-10 pr-3 py-2 border rounded-lg text-[#521502]">
      <SelectValue placeholder="Price Range" />
    </SelectTrigger>
    <SelectContent>
      {/* Lower budget ranges (for open spaces & hotels) */}
      <SelectItem value="50-100">₦50k - ₦100k</SelectItem>
      <SelectItem value="100-200">₦100k - ₦200k</SelectItem>
      <SelectItem value="200-500">₦200k - ₦500k</SelectItem>
      <SelectItem value="500-800">₦500k - ₦800k</SelectItem>
      <SelectItem value="800+">₦800k+</SelectItem>
    </SelectContent>
  </Select>
</div>

        {/* Search Button */}
        <button
          className="bg-[#521502] text-white px-6 py-2 rounded-lg hover:bg-[#5c2b1d] transition w-full md:w-auto"
          onClick={() =>
            onSearch({
              location: tempLocation,
              facility: tempFacility,
              purpose: tempPurpose,
              priceRange: tempPriceRange,
            })
          }
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
