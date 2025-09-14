import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do I book a room/venue?",
    answer:
      "You can search for hotels, view details, and click 'Reserve' to complete your booking.",
  },
  {
    question: "Can I modify or cancel a booking?",
    answer:
      "Yes, you can manage your bookings from your account dashboard.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept credit/debit cards, bank transfer, and wallet payments.",
  },
  {
    question: "Do I need to pay in advance?",
    answer:
      "Some hotels require prepayment, while others allow pay-on-arrival. Check the hotel policy before booking.",
  },
  {
    question: "What are the standard check-in and check-out times?",
    answer:
      "Check-in is usually from 2:00 PM, and check-out by 12:00 PM (may vary by hotel).",
  },
  {
    question: "Can I request early check-in or late check-out?",
    answer:
      "Yes, based on availability. Additional charges may apply.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "Refunds depend on the hotel’s cancellation policy. Always check before booking.",
  },
  {
    question: "Are pets allowed?",
    answer:
      "Pet policies vary by hotel. You’ll see this info on each hotel’s details page.",
  },
  {
    question: "What if I face issues during my stay?",
    answer:
      "You can contact our 24/7 support team from the app.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "Through the 'Help' section in your profile menu or via email/phone.",
  },
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-[#521502]">
          Frequently Asked Questions
        </h1>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white shadow rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-5 py-4 text-left text-gray-700 font-medium focus:outline-none"
              >
                {faq.question}
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-4 text-gray-600">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
