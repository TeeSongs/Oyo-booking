import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; 
import { Pencil } from "lucide-react";

function Profile() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentReservation = location.state?.reservation;

  const [formData, setFormData] = useState({
    name: "Joel Olorunfemi Olaide",
    email: "phemy4real96@gmail.com",
    dob: "30th June, 1996, 28 years old",
    phone: "081* *** **31",
    location: "Lagos, Nigeria",
  });

  // ===== Profile picture state =====
  const [profilePic, setProfilePic] = useState("/OyoPhotos/Ellipse 77.png");

  useEffect(() => {
    // Load saved profile data
    const savedData = JSON.parse(localStorage.getItem("profileData"));
    if (savedData) {
      setFormData(savedData);
      if (savedData.avatar) setProfilePic(savedData.avatar);
    }
  }, []);

  // ===== Handle form change =====
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ===== Handle profile photo upload =====
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setProfilePic(reader.result);
      // Save to formData so it persists in localStorage
      setFormData((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // ===== Handle form submit =====
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("profileData", JSON.stringify(formData));
    navigate("/welcome");
  };

  const handleManageCards = () => navigate("/manage-cards");

  const handleManageReservations = () => navigate("/reservations");

  const handleManageBooking = () => {
    if (!currentReservation) {
      alert("No reservation selected.");
      return;
    }

    const { type, id } = currentReservation;
    const existingReservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const alreadySaved = existingReservations.find(
      (res) => res.type === type && res.id === id
    );
    if (!alreadySaved) {
      existingReservations.push({ type, id });
      localStorage.setItem("reservations", JSON.stringify(existingReservations));
    }
    navigate(`/booking/${type}/${id}`);
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      localStorage.clear();
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-50 py-10 px-6">
      <div className="flex flex-col md:flex-row gap-10 w-full max-w-6xl">
        
        {/* ===== LEFT SIDEBAR ===== */}
        <div className="md:w-1/3 flex flex-col items-center">
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40 rounded-full border-8 border-[#4A1D0F] overflow-hidden">
              <img
                src={profilePic}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            <button className="mt-2 flex items-center gap-1 text-sm text-gray-600 hover:text-[#4A1D0F]">
              <Pencil size={16} /> Edit Photo
            </button>
          </div>

          <div className="mt-8 flex flex-col gap-3 w-full">
            <button
              onClick={handleManageCards}
              className="bg-[#4A1D0F] text-white py-2 rounded-lg"
            >
              Manage Cards
            </button>

            <button
              onClick={handleManageReservations}
              className="bg-[#5C1F0F] text-white py-2 rounded-lg"
            >
              Manage Reservations
            </button>

            <button
              onClick={handleDeleteAccount}
              className="bg-red-700 text-white py-2 rounded-lg"
            >
              Delete Account
            </button>

            {currentReservation && (
              <button
                onClick={handleManageBooking}
                className="bg-[#7A2B1C] text-white py-2 rounded-lg mt-2"
              >
                Go to Current Booking
              </button>
            )}
          </div>
        </div>

        {/* ===== RIGHT FORM ===== */}
        <div className="md:w-2/3">
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-xl p-6 w-full"
          >
            <h2 className="text-xl font-semibold text-[#4A1D0F] mb-6">
              Edit Profile
            </h2>

            <div className="mb-4">
              <label className="block text-sm text-[#4A1D0F] mb-1">Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm text-[#4A1D0F] mb-1">Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm text-[#4A1D0F] mb-1">
                Date of Birth, Age:
              </label>
              <input
                type="text"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm text-[#4A1D0F] mb-1">
                Phone Number:
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm text-[#4A1D0F] mb-1">
                Location:
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#4A1D0F] text-white py-3 rounded-lg font-semibold"
            >
              Save & Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
