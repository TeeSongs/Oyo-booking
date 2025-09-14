import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import { venues } from "../data/venue.js";

const BookingPage = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");

  // ✅ Auto-fill from profileData stored in localStorage
  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("profileData"));
    if (savedProfile) {
      setCustomerName(savedProfile.name || "");
      setCustomerContact(savedProfile.phone || "");
    }
  }, []);

  let item;
  const normalizedType = type?.toLowerCase();

  if (normalizedType === "hotel" || normalizedType === "hotels") {
    item = venues.hotels.find((h) => h.id === parseInt(id));
  }
  if (normalizedType === "event" || normalizedType === "events") {
    item = venues.events.find((e) => e.id === parseInt(id));
  }
  if (normalizedType === "open-space" || normalizedType === "open-spaces") {
    item = venues.openSpaces.find((o) => o.id === parseInt(id));
  }

  if (!item) {
    return <h1 className="p-10 text-red-500">Booking not found!</h1>;
  }

  // Function to calculate duration in days
  const calculateDuration = (from, to) => {
    if (!from || !to) return "N/A";
    const fromTime = new Date(from).getTime();
    const toTime = new Date(to).getTime();
    const diffDays = Math.ceil((toTime - fromTime) / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} day(s)` : "1 day";
  };

  // ✅ Save reservation and go to Profile
  const goToProfile = () => {
    if (!customerName.trim() || !customerContact.trim()) {
      alert("Please enter your name and contact before proceeding.");
      return;
    }

    const storedReservations = JSON.parse(localStorage.getItem("reservations")) || [];

    const newReservation = {
      id: item.id,
      type: normalizedType,
      name: item.name,
      address: item.address,
      image: item.image,
      from: fromDate,
      to: toDate,
      duration: calculateDuration(fromDate, toDate),

      // 👇 Collected from form
      customerName,
      customerContact,

      // Extra metadata
      date: new Date().toLocaleDateString(),
      validity: calculateDuration(fromDate, toDate),
      status: "Active",
    };

    // Avoid duplicates
    const exists = storedReservations.some(
      (res) => res.id === newReservation.id && res.type === newReservation.type
    );

    if (!exists) {
      storedReservations.push(newReservation);
      localStorage.setItem("reservations", JSON.stringify(storedReservations));
    }

    navigate("/profile", { state: { reservation: { type: normalizedType, id: item.id } } });
  };

  return (
    <div className="bg-[#F9F7F6] min-h-screen flex flex-col">
      {/* Hero Image */}
      <section className="px-6 py-6">
        <div className="rounded-2xl overflow-hidden">
          <img src={item.image} alt={item.name} className="w-full h-[400px] object-cover" />
        </div>
      </section>

      {/* Info */}
      <section className="text-center py-4">
        <h2 className="text-3xl font-bold text-[#4A1F0F]">{item.name}</h2>
        <p className="text-gray-600 mt-2 flex items-center justify-center gap-2">
          <MapPin className="w-5 h-5 text-[#4A1F0F]" /> {item.address}
        </p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Star className="w-5 h-5 text-yellow-500" />
          <span>
            {item.rating} ({item.reviews ? item.reviews : "No"} reviews)
          </span>
        </div>
      </section>

      {/* Room Types - only for Hotels */}
      {normalizedType.includes("hotel") && item.rooms && (
        <section className="px-6 py-6">
          <h3 className="text-2xl font-bold text-[#4A1F0F] text-center mb-6">Room Types</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {item.rooms.map((room, i) => (
              <button
                key={i}
                className="px-4 py-3 rounded-lg border border-gray-300 bg-gray-100 hover:bg-[#4A1F0F] hover:text-white transition"
              >
                <div className="font-semibold">{room.type}</div>
                <div className="text-sm">{room.price}</div>
              </button>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-6">
            N.B: Gym, Spa, Swimming pool and other recreational activities are
            charged on the spot. <br /> Some room packages include these.
          </p>
        </section>
      )}

      {/* Reservation Date */}
      <section className="px-6 py-6 text-center">
        <h3 className="text-2xl font-bold text-[#4A1F0F] mb-6">Reservation Date</h3>
        <div className="flex justify-center gap-8">
          <div>
            <p className="mb-2 font-medium">From:</p>
            <input
              type="date"
              className="px-3 py-2 border rounded-lg text-gray-600"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div>
            <p className="mb-2 font-medium">To:</p>
            <input
              type="date"
              className="px-3 py-2 border rounded-lg text-gray-600"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Customer Info */}
      <section className="px-6 py-6 text-center">
        <h3 className="text-2xl font-bold text-[#4A1F0F] mb-4">Your Details</h3>
        <div className="flex flex-col gap-4 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Enter your name"
            className="px-4 py-3 border rounded-lg"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter your contact (e.g., phone)"
            className="px-4 py-3 border rounded-lg"
            value={customerContact}
            onChange={(e) => setCustomerContact(e.target.value)}
          />
        </div>
      </section>

      {/* Validity */}
      <section className="px-6 py-6 text-center">
        <h3 className="text-2xl font-bold text-[#4A1F0F] mb-2">Validity</h3>
        <p className="text-gray-500 mb-4">This displays the number of days reserved</p>
        <button className="border px-6 py-3 rounded-full text-[#4A1F0F] font-semibold">
          Reservation spans for {calculateDuration(fromDate, toDate)}
        </button>
      </section>

      {/* Proceed & Go to Profile Buttons */}
      <div className="flex justify-center gap-6 py-8">
        <Link to={`/pay-now/${type}/${id}`}>
          <button className="bg-[#4A1F0F] text-white px-10 py-3 rounded-lg font-semibold">
            Proceed
          </button>
        </Link>

        <button
          onClick={goToProfile}
          className="bg-[#5C1F0F] text-white px-10 py-3 rounded-lg font-semibold"
        >
          Go to Profile
        </button>
      </div>
    </div>
  );
};

export default BookingPage;
