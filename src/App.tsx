import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProviderCard from "./components/ProviderCard";
import CalendarView from "./components/CalendarView";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProviderCard />} />
        <Route path="/calendar/:id" element={<CalendarView />} />
      </Routes>
    </Router>
  );
}

export default App;
