import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// 🧠 AI Components
import ChatWidget from "./components/ChatWidget";

// 🌍 Main Components
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Travel from "./components/Travel";
import Viewstatus from "./components/Viewstatus";
import Flights from "./components/Flights";
import Trains from "./components/Trains";
import Hotels from "./components/Hotels";
import Buses from "./components/Buses";
import BusesResult from "./components/BusesResult";
import SelectSeats from "./components/SelectSeats";
import Payment from "./components/Payment";
import BookingConfirm from "./components/BookingConfirm";
import TicketPrint from "./components/TicketPrint";

import TrainBook from "./components/TrainBook";
import TrainResults from "./components/TrainResults";
import BookingConfirmation from "./components/BookingConfirmation";
import BankTransition from "./components/BankTransition";

import Cabs from "./components/Cabs";
import Offers from "./components/Offers";
import CustomerCare from "./components/CustomerCare";
import Help from "./components/Help";
import About from "./components/About";
import ContactUs from "./components/ContactUs";

import SearchResults from "./components/SearchResults";
import BookingPage from "./components/BookingPage";
import SeatSelection from "./components/SeatSelection";
import PaymentPage from "./components/PaymentPage";
import TrainFood from "./components/TrainFood";

// 🔐 Forgot Password Flow
import ForgotPassword from "./components/ForgotPassword";
import OtpVerification from "./components/OtpVerification";
import ResetPassword from "./components/ResetPassword";

// 🚫 Suppress "Script error." (keep for safety)
window.onerror = function (message, source) {
  if (
    message === "Script error." ||
    (source && source.includes("translate.google.com"))
  ) {
    return true; // prevents showing the error
  }
  return false; // let other errors show
};

function App() {
  return (
    <Router>
      <div className="App">
        {/* 🔹 All App Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/travel" element={<Travel />} />
          <Route path="/viewstatus" element={<Viewstatus />} />
          <Route path="/trains" element={<Trains />} />
          <Route path="/train-food" element={<TrainFood />} />

          {/* Forgot Password */}
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<OtpVerification />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Bookings */}
          <Route path="/flights" element={<Flights />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/buses" element={<Buses />} />
          <Route path="/busesresult" element={<BusesResult />} />
          <Route path="/select-seats" element={<SelectSeats />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirm-booking" element={<BookingConfirm />} />
          <Route path="/train-results" element={<TrainResults />} />
          <Route path="/train-book" element={<TrainBook />} />
          <Route path="/bank-transition" element={<BankTransition />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />

          {/* Flights Booking Flow */}
          <Route path="/search" element={<SearchResults />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/seats" element={<SeatSelection />} />
          <Route path="/payment-page" element={<PaymentPage />} />

          <Route path="/ticket" element={<TicketPrint />} />
          <Route path="/cabs" element={<Cabs />} />

          {/* Extra Pages */}
          <Route path="/offers" element={<Offers />} />
          <Route path="/customer-care" element={<CustomerCare />} />
          <Route path="/help" element={<Help />} />
          <Route path="/about" element={<About />} />
          <Route path="/contactus" element={<ContactUs />} />
        </Routes>

        {/* 💬 AI Chatbot always visible */}
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;
