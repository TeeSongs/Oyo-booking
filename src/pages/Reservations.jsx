import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";

function Reservations() {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Dynamic profile picture
  const [profilePic, setProfilePic] = useState("/user-avatar.jpg");

  useEffect(() => {
    const storedReservations = JSON.parse(localStorage.getItem("reservations")) || [];
    setReservations(storedReservations);

    // Load initial profile avatar
    const profileData = JSON.parse(localStorage.getItem("profileData"));
    if (profileData?.avatar) setProfilePic(profileData.avatar);

    // Listen for profile picture updates in localStorage
    const handleStorageChange = (event) => {
      if (event.key === "profileData") {
        const updatedData = JSON.parse(event.newValue);
        if (updatedData?.avatar) setProfilePic(updatedData.avatar);
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // ===== Upload Profile Picture =====
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfilePic(reader.result);

      // Save to localStorage
      const profileData = JSON.parse(localStorage.getItem("profileData")) || {};
      profileData.avatar = reader.result;
      localStorage.setItem("profileData", JSON.stringify(profileData));
    };
    reader.readAsDataURL(file);
  };

  const reservationDetails = (res) => {
    switch (res.type) {
      case "hotel":
        return {
          status: "Active",
          address: res.address || "Powerhouse road, Oyo State Secretariat, Ibadan, Oyo State",
          duration: res.duration || "7 days",
          image: res.image || "/OyoPhotos/hotel.jpg",
        };
      case "event":
        return {
          status: "Active",
          address: res.address || "Event Centre, Ibadan, Oyo State",
          duration: res.duration || "3 days",
          image: res.image || "/OyoPhotos/event.jpg",
        };
      case "open-space":
        return {
          status: "Active",
          address: res.address || "Open Space, Ibadan, Oyo State",
          duration: res.duration || "2 days",
          image: res.image || "/OyoPhotos/open-space.jpg",
        };
      default:
        return {
          status: "Active",
          address: res.address || "Unknown",
          duration: res.duration || "1 day",
          image: res.image || "/OyoPhotos/placeholder.jpg",
        };
    }
  };

 const handleViewDetails = (res) => {
  navigate(`/reservation/${res.type}/${res.id}`, { state: { reservation: res } });
};

  const handleReportError = (res) => {
    setSelectedReservation(res);
    setErrorMessage("");
    setModalOpen(true);
  };
  const submitError = () => {
    if (!errorMessage.trim()) {
      alert("Please enter a message before submitting.");
      return;
    }
    console.log(`Error reported for reservation ID ${selectedReservation.id}: ${errorMessage}`);
    alert("Error reported successfully!");
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 bg-white shadow-sm">
        <h2 className="text-xl font-bold text-[#521502]">OYO BOOKING.COM</h2>
        <ul className="hidden md:flex gap-6 text-[#521502] font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/hotel">Hotel</Link></li>
          <li><Link to="/event-centre">Event Centre</Link></li>
          <li><Link to="/open-space">Open Space</Link></li>
          <li><Link to="/faq">FAQ</Link></li>
        </ul>

        {/* Profile Avatar with Upload */}
        <div className="relative">
          <Link to="/profile" title="Go to your profile">
            <img
              src={profilePic}
              alt="User"
              className="w-10 h-10 rounded-full border-2 border-[#521502] hover:scale-105 transition"
            />
          </Link>
          {/* Hidden file input */}
          <input
            type="file"
            accept="image/*"
            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer rounded-full"
            onChange={handleAvatarChange}
          />
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-6 py-10">
        <div>
          <img src="/OyoPhotos/reserve.png" alt="Reserved" className="rounded-2xl object-cover shadow-sm w-full" />
        </div>
        <div className="flex flex-col gap-6">
          {reservations.length === 0 && (
            <p className="text-gray-500 text-center mt-10">You have no reservations yet.</p>
          )}
          {reservations.map((res) => {
            const details = reservationDetails(res);
            return (
              <div key={res.id} className="flex gap-4 p-4 border-2 border-[#521502] rounded-xl">
                <img src={details.image} alt={res.type} className="w-24 h-24 object-cover rounded-full" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg text-[#521502]">{res.type.toUpperCase()}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${details.status === "Active" ? "bg-green-600 text-white" : details.status === "Cancelled" ? "bg-red-600 text-white" : "bg-gray-500 text-white"}`}>
                      {details.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    <MapPin size={14} /> {details.address}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">⏱ {details.duration}</p>
                  <div className="flex gap-2 mt-3">
                    <Button className="bg-[#521502] hover:bg-[#3a0e01] text-white text-xs" onClick={() => handleViewDetails(res)}>View details</Button>
                    <Button variant="outline" className="border-[#521502] text-[#521502] text-xs" onClick={() => handleReportError(res)}>Report error</Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md relative">
            <h3 className="text-xl font-bold mb-4">Report Error for {selectedReservation.type.toUpperCase()}</h3>
            <textarea
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
              rows={4}
              placeholder="Describe the error..."
              value={errorMessage}
              onChange={(e) => setErrorMessage(e.target.value)}
            />
            <div className="flex justify-end gap-3">
              <Button variant="outline" className="border-gray-400 text-gray-700" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button className="bg-[#521502] hover:bg-[#3a0e01] text-white" onClick={submitError}>Submit</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reservations;
