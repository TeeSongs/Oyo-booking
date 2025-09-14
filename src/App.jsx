import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import WhyBookUs from "./components/WhyBookUs";
import TopVenues from "./components/TopVenues";
import ExtraFeatures from "./components/ExtraFeatures";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Profile from "./components/Profile";
import Signup from "./pages/Signup";
import WelcomePage from "./pages/WelcomePage";
import HotelPage from "./pages/HotelPage";
import EventCentre from "./pages/EventCentre";
import OpenSpace from "./pages/OpenSpace";
import DescriptionPage from "./pages/DescriptionPage"; 
import BookingPage from "./pages/BookingPage";
import FAQPage from "./pages/FAQPage";
import PayNowPage from "./pages/PayNowPage";
import PaymentPage from "./pages/paymentPage";
import ManageCards from "./pages/ManageCards";
import ForgotPasswordPage from "./pages/ForgetPasswordPage";
import Reservations from "./pages/Reservations";
import ReservationDetails from "./pages/ReservationDetails";
import SearchResults from "./pages/SearchResults";

import "./App.css";

function AppLayout() {
  const location = useLocation();

  // Hide Navbar + Footer on auth + booking pages
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname.startsWith("/payment") ||
    location.pathname.startsWith("/forgot-password")||
    location.pathname.startsWith("/reservations")||
    location.pathname.startsWith("/reservation");

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <WhyBookUs />
              <TopVenues />
              <ExtraFeatures />
              <Newsletter />
            </>
          }
        />

        {/* Search Results */}
        <Route path="/search-results" element={<SearchResults />} />
        {/* Hotels */}
        <Route path="/hotel" element={<HotelPage />} />

        {/* Event Centres */}
        <Route path="/event-centre" element={<EventCentre />} />

        {/* Open Space */}
        <Route path="/open-space" element={<OpenSpace />} />

        {/* 🔑 Dynamic Description Page for all venues */}
        <Route path="details/:type/:id" element={<DescriptionPage />} />

        {/* Booking */}
        <Route path="/booking/:type/:id" element={<BookingPage />} />

        {/* Pay Now (with venue details) */}
<Route path="/pay-now/:type/:id" element={<PayNowPage />} />

{/* Payment (generic checkout) */}
<Route path="/payment" element={<PaymentPage />} />

        {/* Manage Cards */}
        <Route path="/manage-cards" element={<ManageCards />} />

        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Reservations */}
        <Route path="/reservations" element={<Reservations />} />

        {/* Reservation Details */}
        <Route path="/reservation/:type/:id" element={<ReservationDetails />} />


        {/* Other Pages */}
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/search-results" element={<h1 className="p-10 text-2xl">Search Results Page</h1>} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
