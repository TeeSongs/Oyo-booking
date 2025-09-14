import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    // Here you can send the email to your backend API
    // For now, we'll just log it and show a success message
    console.log("Subscribed Email:", email);
    setMessage("Thank you for subscribing!");
    setEmail(""); // clear input
  };

  return (
    <section className="bg-[#F8C7BB] py-16 px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-[#4A1E0E]">
          Subscribe to our Newsletter
        </h2>
        <p className="text-gray-700 mt-2">
          Stay in the loop with everything you need to know.
        </p>

        <form
          className="mt-8 flex items-center justify-center"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            placeholder="Email:"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white w-full max-w-md px-4 py-3 rounded-l-full focus:outline-none text-gray-700"
          />
          <button
            type="submit"
            className="bg-[#4A1E0E] text-white font-semibold px-6 py-3 rounded-r-full hover:bg-[#3a150a] transition"
          >
            Subscribe
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-sm ${
              message.includes("Thank") ? "text-[#4A1E0E]" : "text-[#ff0000]"
            }`}
          >
            {message}
          </p>
        )}

        <p className="text-gray-700 text-sm mt-4">
          We care about your data in our{" "}
          <a href="#" className="font-semibold underline">
            privacy policy
          </a>
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
