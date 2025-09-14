import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // ✅ Added Link
import Navbar from "@/components/Navbar";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    otherNames: "",
    phone: "",
    email: "",
    dob: "",
    location: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const password = formData.password.trim();
  const confirmPassword = formData.confirmPassword.trim();

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  console.log("Form submitted:", formData);

  alert("Sign up successful! Redirecting to login...");
  navigate("/login");
};

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ✅ Navbar */}
      <Navbar />

      <div className="flex flex-col md:flex-row items-start gap-10 w-full max-w-6xl mx-auto py-10 px-6">
        {/* ===== LEFT IMAGE ===== */}
        <div className="md:w-1/2">
          <img
            src="/OyoPhotos/Group 63.png"
            alt="Signup Illustration"
            className="w-full h-full object-cover rounded-2xl shadow-md"
          />
        </div>

        {/* ===== RIGHT FORM ===== */}
        <div className="md:w-1/2 w-full">
          <form onSubmit={handleSubmit} className="bg-white w-full space-y-4">
            {/* First Name */}
            <div>
              <label className="block text-[#4A1D0F] text-sm mb-1">First Name:</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2 focus:outline-none"
                required
              />
            </div>

            {/* Other Names */}
            <div>
              <label className="block text-[#4A1D0F] text-sm mb-1">Other Names:</label>
              <input
                type="text"
                name="otherNames"
                value={formData.otherNames}
                onChange={handleChange}
                placeholder="Enter your other names"
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2 focus:outline-none"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-[#4A1D0F] text-sm mb-1">Phone Number:</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2 focus:outline-none"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[#4A1D0F] text-sm mb-1">Valid Email Address:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter valid Email"
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2 focus:outline-none"
                required
              />
            </div>

            {/* DOB + Location */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#4A1D0F] text-sm mb-1">Date of Birth:</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2 focus:outline-none"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Age should not be lower than 18.</p>
              </div>

              <div>
                <label className="block text-[#4A1D0F] text-sm mb-1">Location:</label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2 focus:outline-none"
                  required
                >
                  <option value="">Select</option>
                  <option value="lagos">Lagos</option>
                  <option value="abuja">Abuja</option>
                  <option value="ibadan">Ibadan</option>
                  <option value="kano">Kano</option>
                </select>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[#4A1D0F] text-sm mb-1">Choose Password:</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2 focus:outline-none"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Password should be alphanumeric to make it stronger.</p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[#4A1D0F] text-sm mb-1">Confirm Password:</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="w-full border border-[#4A1D0F] rounded-lg px-4 py-2 focus:outline-none"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#4A1D0F] text-white py-3 rounded-lg font-semibold mt-4"
            >
              Sign Up
            </button>

            {/* Login link */}
            <div className="text-center mt-4 text-sm text-gray-600">
              Already have an account?{" "}
              <Link to="/login" className="text-[#4A1D0F] font-semibold hover:underline">
                Log in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
