import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import MyBookings from "./pages/MyBookings";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/events" element={<Events />} />

        <Route path="/booking/:eventId" element={<Booking />} />

        <Route path="/confirmation" element={<Confirmation />} />

        <Route path="/my-bookings" element={<MyBookings />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;