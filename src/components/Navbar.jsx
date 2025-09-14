import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 py-6 bg-white relative">
      {/* Logo */}
      <h2 className="text-lg md:text-xl font-bold text-[#521502]">
        OYO BOOKING.COM
      </h2>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
        <li>
          <Link to="/" className="text-[#440202] hover:underline">
            Home
          </Link>
        </li>
        <li>
          <Link to="/hotel" className="text-[#440202] hover:underline">
            Hotel
          </Link>
        </li>
        <li>
          <Link to="/event-centre" className="text-[#440202] hover:underline">
            Event Centre
          </Link>
        </li>
        <li>
          <Link to="/open-space" className="text-[#440202] hover:underline">
            Open Space
          </Link>
        </li>
        <li>
          <Link to="/faq" className="text-[#440202] hover:underline">
            FAQ
          </Link>
        </li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden md:flex gap-3">
        <Link
          to="/login"
          className="px-4 py-2 border border-[#521502] rounded-lg text-[#521502] hover:bg-[#521502] hover:text-white transition"
        >
          Log in
        </Link>
        <Link
          to="/signup"
          className="px-4 py-2 bg-[#521502] text-white rounded-lg hover:bg-[#3a1002] transition"
        >
          Sign up
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-[#521502]"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t md:hidden z-50">
          <ul className="flex flex-col items-start p-4 space-y-4 text-gray-700 font-medium">
            <li>
              <Link
                to="/"
                className="block w-full text-[#440202] hover:underline"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/hotel"
                className="block w-full text-[#440202] hover:underline"
                onClick={() => setIsOpen(false)}
              >
                Hotel
              </Link>
            </li>
            <li>
              <Link
                to="/event-centre"
                className="block w-full text-[#440202] hover:underline"
                onClick={() => setIsOpen(false)}
              >
                Event Centre
              </Link>
            </li>
            <li>
              <Link
                to="/open-space"
                className="block w-full text-[#440202] hover:underline"
                onClick={() => setIsOpen(false)}
              >
                Open Space
              </Link>
            </li>
            <li>
              <Link
                to="/faq"
                className="block w-full text-[#440202] hover:underline"
                onClick={() => setIsOpen(false)}
              >
                FAQ
              </Link>
            </li>
          </ul>
          <div className="flex flex-col gap-3 p-4 border-t">
            <Link
              to="/login"
              className="px-4 py-2 border border-[#521502] rounded-lg text-[#521502] hover:bg-[#521502] hover:text-white transition"
              onClick={() => setIsOpen(false)}
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 bg-[#521502] text-white rounded-lg hover:bg-[#3a1002] transition"
              onClick={() => setIsOpen(false)}
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
