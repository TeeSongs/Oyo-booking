import React from "react";
import { Mail, Phone, Instagram, Facebook, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#4A1E0E] text-white py-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo / Brand */}
        <div>
          <h3 className="text-2xl font-extrabold mb-4">OYO BOOKING.COM</h3>
          <div className="mt-6">
            <p className="font-semibold mb-2">Follow Us</p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/oyobooking"
                target="_blank"
                rel="noopener noreferrer"
                className="border p-2 rounded-full"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/oyobooking"
                target="_blank"
                rel="noopener noreferrer"
                className="border p-2 rounded-full"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/oyobooking"
                target="_blank"
                rel="noopener noreferrer"
                className="border p-2 rounded-full"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="mt-2 text-sm">@oyobooking</p>
          </div>
        </div>

        {/* Links column 1 */}
        <div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/hotel">Hotel</Link></li>
            <li><Link to="/event-centre">Event Centre</Link></li>
            <li><Link to="/open-space">Open Space</Link></li>
            <li><Link to="/faq">FAQs</Link></li>
          </ul>
        </div>

        {/* Links column 2 */}
        <div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/login">Log in</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><Link to="/privacy">Privacy & Policy</Link></li>
            <li><Link to="/help">Help Centre</Link></li>
            <li><Link to="/search-results">Search</Link></li>
            <li><Link to="/top-venues">Top Rated Venues</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold mb-4">Contact Us</h4>
          <div className="flex items-start gap-3 mb-4">
            <Mail className="w-5 h-5" />
            <div>
              <p className="font-semibold text-sm">Email</p>
              <p className="text-xs">youremailid@gmail.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5" />
            <div>
              <p className="font-semibold text-sm">Contact</p>
              <p className="text-xs">+234 810 200 9231</p>
              <p className="text-[10px] text-gray-300">
                (Standard call rates apply)
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
