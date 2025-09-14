import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const PaymentPage = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false); // ✅ modal state


   const handleLogout = () => {
    navigate("/login"); // redirect to login page
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 shadow">
        <h1 className="text-xl font-bold text-[#521502]">OYO BOOKING.COM</h1>
        <nav className="space-x-6 text-[#521502] font-medium">
          <a href="/">Home</a>
          <a href="/hotels">Hotel</a>
          <a href="/event-center">Event Centre</a>
          <a href="/open-space">Open Space</a>
          <a href="/faq">FAQ</a>
        </nav>
        <button
        onClick = {handleLogout}
        
        className="bg-[#9B0B0B] text-white px-4 py-2 rounded-lg">
          Log out
        </button>
      </header>

      {/* Body */}
      <main className="flex flex-1 px-8 py-10 gap-8">
        {/* Sidebar */}
        <aside className="w-1/4 bg-gray-200 p-6 rounded-lg flex flex-col space-y-6">
          {/* Open Modal */}
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#B90E0E] text-white py-2 rounded-lg font-semibold"
          >
            Add new card
          </button>

          {/* Navigate to Manage Cards */}
          <button
            onClick={() => navigate("/manage-cards")}
            className="bg-[#521502] text-white py-2 rounded-lg font-semibold"
          >
            Manage existing cards
          </button>
        </aside>

        {/* Card Form Section */}
        <section className="flex-1 flex flex-col items-center">
          {/* Card Preview */}
          <div className="mb-8 flex justify-center">
            <img
              src="/OyoPhotos/Group 143.png"
              alt="Card Preview"
              className="w-[350px] h-[200px] rounded-xl shadow-md object-cover"
            />
          </div>

          {/* Payment Instructions */}
          <p className="text-gray-600">
            Select or add a new card to continue with payment.
          </p>
        </section>
      </main>

      {/* ✅ Modal (popup) */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-[400px] p-6 rounded-lg shadow-lg relative">
            {/* Close button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-[#521502] mb-4">
              Add New Card
            </h2>

            {/* Card Form */}
            <form className="space-y-4">
              <div>
                <label className="block text-[#521502] font-semibold mb-1">
                  Name on card:
                </label>
                <input
                  type="text"
                  className="w-full border border-[#521502] rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-[#521502] font-semibold mb-1">
                  Card Number:
                </label>
                <input
                  type="text"
                  className="w-full border border-[#521502] rounded-lg px-3 py-2"
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-[#521502] font-semibold mb-1">
                    CVV:
                  </label>
                  <input
                    type="text"
                    className="w-full border border-[#521502] rounded-lg px-3 py-2"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[#521502] font-semibold mb-1">
                    Expiry Date:
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full border border-[#521502] rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#521502] text-white py-2 rounded-lg font-semibold"
              >
                Save Card
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentPage;
