import React, { useState, useEffect } from "react";

const ManageCards = () => {
  const [cards, setCards] = useState(() => {
    // Load from localStorage or fallback to sample data
    const saved = localStorage.getItem("cards");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            number: "0000 1111 2222 3333",
            type: "Mastercard",
            holder: "OLAIDE JOEL OLORUNFEMI",
            expiry: "04/24",
            isDefault: true,
          },
          {
            id: 2,
            number: "1111 2222 3333 4444",
            type: "VISA",
            holder: "OLAIDE JOEL OLORUNFEMI",
            expiry: "06/26",
            isDefault: false,
          },
        ];
  });

  const [showModal, setShowModal] = useState(false);
  const [newCard, setNewCard] = useState({
    number: "",
    type: "VISA",
    holder: "",
    expiry: "",
  });

  // Save to localStorage whenever cards update
  useEffect(() => {
    localStorage.setItem("cards", JSON.stringify(cards));
  }, [cards]);

  // 🔑 Card style mapping
  const cardStyles = {
    VISA: {
      bg: "bg-gradient-to-r from-blue-500 to-blue-700",
      logo: <span className="text-2xl font-bold text-yellow-300">VISA</span>,
    },
    Mastercard: {
      bg: "bg-gradient-to-r from-red-600 to-orange-500",
      logo: (
        <div className="flex gap-1">
          <div className="w-8 h-8 rounded-full bg-red-600 opacity-80"></div>
          <div className="w-8 h-8 rounded-full bg-orange-400 opacity-80 -ml-4"></div>
        </div>
      ),
    },
    VERVE: {
      bg: "bg-gradient-to-r from-green-600 to-emerald-800",
      logo: <span className="text-2xl font-bold text-white">VERVE</span>,
    },
  };

  const setAsDefault = (id) => {
    setCards((prev) =>
      prev.map((card) => ({
        ...card,
        isDefault: card.id === id,
      }))
    );
  };

  const deleteCard = (id) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    setCards((prev) => [
      ...prev,
      {
        ...newCard,
        id: Date.now(),
        isDefault: prev.length === 0, // first card auto default
      },
    ]);
    setShowModal(false);
    setNewCard({ number: "", type: "VISA", holder: "", expiry: "" });
  };

  return (
    <div className="min-h-screen bg-white flex px-10 py-10 gap-10">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-200 p-6 rounded-md flex flex-col gap-6">
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#5B1D0F] text-white font-semibold py-3 rounded-md"
        >
          Add new card
        </button>
        <button className="bg-red-700 text-white font-semibold py-3 rounded-md">
          Manage existing cards
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Default Card Preview */}
        {cards.find((c) => c.isDefault) && (
          <div
            className={`${
              cardStyles[cards.find((c) => c.isDefault).type].bg
            } text-white rounded-xl p-6 w-[350px] h-[200px] mb-8 flex flex-col justify-between`}
          >
            <div className="flex justify-between items-center">
              <div className="bg-green-500 w-10 h-8 rounded-sm"></div>
              <div className="text-2xl font-bold">
                •••• •••• ••••{" "}
                {cards.find((c) => c.isDefault).number.slice(-4)}
              </div>
            </div>
            <div>
              <p className="text-sm">{cards.find((c) => c.isDefault).expiry}</p>
              <p className="text-sm font-semibold">
                {cards.find((c) => c.isDefault).holder}
              </p>
            </div>
            <div className="flex justify-end">
              {cardStyles[cards.find((c) => c.isDefault).type].logo}
            </div>
          </div>
        )}

        {/* Card List */}
        <div className="space-y-6 mb-10">
          {cards.map((card) => (
            <div
              key={card.id}
              className="flex items-center justify-between text-lg font-semibold text-[#00173D]"
            >
              <p>{card.number}</p>
              <div className="flex items-center gap-3">
                <span className="text-red-600 font-bold">{card.type}</span>
                <span>{card.isDefault ? "◦" : "•"}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4 items-center">
          {cards.map((card) => (
            <div key={card.id} className="flex gap-4 mb-2">
              <button
                className="bg-[#5B1D0F] text-white px-6 py-2 rounded-md font-semibold"
                onClick={() => setAsDefault(card.id)}
              >
                Set {card.number.slice(-4)} as Default
              </button>
              <button
                className="bg-red-700 text-white px-6 py-2 rounded-md font-semibold"
                onClick={() => deleteCard(card.id)}
              >
                Delete {card.number.slice(-4)}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add New Card Modal */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-lg w-[420px] shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Add New Card</h2>

            {/* Live Card Preview */}
            <div
              className={`${
                cardStyles[newCard.type].bg
              } text-white rounded-xl p-6 w-full h-[180px] mb-6 flex flex-col justify-between`}
            >
              <div className="flex justify-between items-center">
                <div className="bg-green-500 w-10 h-8 rounded-sm"></div>
                <div className="text-xl font-bold">
                  {newCard.number
                    ? `•••• •••• •••• ${newCard.number.slice(-4)}`
                    : "•••• •••• •••• ••••"}
                </div>
              </div>
              <div>
                <p className="text-sm">{newCard.expiry || "MM/YY"}</p>
                <p className="text-sm font-semibold">
                  {newCard.holder || "CARD HOLDER"}
                </p>
              </div>
              <div className="flex justify-end">
                {cardStyles[newCard.type].logo}
              </div>
            </div>

            {/* Card Form */}
            <form onSubmit={handleAddCard} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Card Number"
                value={newCard.number}
                onChange={(e) =>
                  setNewCard({ ...newCard, number: e.target.value })
                }
                required
                className="border px-3 py-2 rounded"
              />
              <input
                type="text"
                placeholder="Card Holder"
                value={newCard.holder}
                onChange={(e) =>
                  setNewCard({ ...newCard, holder: e.target.value })
                }
                required
                className="border px-3 py-2 rounded"
              />
              <input
                type="text"
                placeholder="Expiry (MM/YY)"
                value={newCard.expiry}
                onChange={(e) =>
                  setNewCard({ ...newCard, expiry: e.target.value })
                }
                required
                className="border px-3 py-2 rounded"
              />
              <select
                value={newCard.type}
                onChange={(e) =>
                  setNewCard({ ...newCard, type: e.target.value })
                }
                className="border px-3 py-2 rounded"
              >
                <option value="VISA">VISA</option>
                <option value="Mastercard">Mastercard</option>
                <option value="VERVE">VERVE</option>
              </select>

              <div className="flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#5B1D0F] text-white rounded"
                >
                  Add Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCards;
