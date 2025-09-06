import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../types";
import { useNavigate } from "react-router-dom";
import "./CalendarView.css";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const hours = Array.from(
  { length: 24 },
  (_, i) => `${i.toString().padStart(2, "0")}:00`
);

const CalendarView: React.FC = () => {
  const providers = useSelector((state: RootState) => state.roster.providers);
  const [selectedProviders, setSelectedProviders] = useState(
    providers.slice(0, 5)
  );
  const navigate = useNavigate();

  const removeProvider = (id: number) => {
    setSelectedProviders((prev) => prev.filter((p) => p.id !== id));
  };

  const clearAll = () => setSelectedProviders([]);

  return (
    <div className="calendar-page">
      {/* 🔹 Top Header */}
      <div className="top-header">
        <div className="left">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ←
          </button>
          <h2>Provider Calendar</h2>
        </div>
        <div className="right">
          <button
            className="icon-btn"
            onClick={() => {
              if (selectedProviders.length > 0) {
                navigate(`/`);
              }
            }}
          >
            ☰
          </button>
          <button
            className="icon-btn"
            onClick={() => {
              if (selectedProviders.length > 0) {
                navigate(`/calendar/${selectedProviders[0].id}`);
              }
            }}
          >
            📅
          </button>
        </div>
      </div>

      <div className="calendar-container">
        {/* Sidebar */}
        <div className="calendar-sidebar">
          {selectedProviders.map((p, idx) => (
            <div key={p.id} className={`provider-tag color-${idx % 5}`}>
              {p.name}
              <button
                className="remove-btn"
                onClick={() => removeProvider(p.id)}
              >
                ✕
              </button>
            </div>
          ))}
          {selectedProviders.length > 0 && (
            <button className="clear-btn" onClick={clearAll}>
              Clear All
            </button>
          )}
        </div>

        {/* Main calendar area */}
        <div className="calendar-main">
          {/* Calendar Header */}
          <div className="calendar-header">
            <div className="nav">
              <button>&lt;</button>
              <span>16–22 Jun 2024</span>
              <button>&gt;</button>
            </div>
            <div className="legend">
              <span className="legend-box filled"></span> Session Event
              <span className="legend-box outlined"></span> Calendar Event
            </div>
            <input className="search-box" placeholder="Enter Text" />
          </div>

          {/* Calendar grid */}
          <div className="calendar-grid">
            {/* Days header */}
            <div className="calendar-days">
              <div className="time-col"></div>
              {days.map((d, i) => (
                <div key={i} className="day-col">
                  <div className="day-header">
                    <div className="day-name">{d}</div>
                    <div className="day-num">{16 + i}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Hours + slots */}
            <div className="calendar-body">
              <div className="time-col">
                {hours.map((h) => (
                  <div key={h} className="time-slot">
                    {h}
                  </div>
                ))}
              </div>
              {days.map((_, i) => (
                <div key={i} className="day-col">
                  {hours.map((h) => (
                    <div key={h} className="slot"></div>
                  ))}
                </div>
              ))}
            </div>

            {/* Example events */}
            <div className="events-layer">
              <div
                className="event purple"
                style={{ gridColumn: 2, gridRow: "2 / 4" }}
              >
                #24217 📹
              </div>
              <div
                className="event green"
                style={{ gridColumn: 3, gridRow: "5 / 7" }}
              >
                MDT Meeting
              </div>
              <div
                className="event orange"
                style={{ gridColumn: 6, gridRow: "9 / 11" }}
              >
                #24217 📹
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
