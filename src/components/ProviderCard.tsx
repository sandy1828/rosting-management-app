import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../types";
import { Link, useNavigate } from "react-router-dom";
import "./ProviderCard.css";

const ProviderCard: React.FC = () => {
  const providers = useSelector((state: RootState) => state.roster.providers);
  const selectedDate = useSelector(
    (state: RootState) => state.roster.selectedDate
  );
  const navigate = useNavigate();

  const [activeDate, setActiveDate] = useState<number>(21); // default active date

  const uniqueProviders = providers.filter(
    (p, index, self) => index === self.findIndex((x) => x.id === p.id)
  );

  const getColor = (status: string) => {
    switch (status) {
      case "online":
        return "slot online";
      case "offline":
        return "slot offline";
      case "online+offline":
        return "slot both";
      case "blocked":
        return "slot blocked";
      case "online_booked":
        return "slot online-booked";
      case "offline_booked":
        return "slot offline-booked";
      default:
        return "slot empty";
    }
  };

  const timeSlots = [
    "08:00",
    "08:15",
    "08:30",
    "08:45",
    "09:00",
    "09:15",
    "09:30",
    "09:45",
    "10:00",
    "10:15",
    "10:30",
    "10:45",
    "11:00",
    "11:15",
    "11:30",
    "11:45",
    "12:00",
    "12:15",
    "12:30",
    "12:45",
    "13:00",
    "13:15",
    "13:30",
    "13:45",
    "14:00",
    "14:15",
    "14:30",
    "14:45",
    "15:00",
    "15:15",
    "15:30",
    "15:45",
    "16:00",
    "16:15",
    "16:30",
    "16:45",
    "17:00",
    "17:15",
    "17:30",
    "17:45",
  ];

  return (
    <div className="provider-page">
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
              if (uniqueProviders.length > 0) {
                navigate(`/}`);
              }
            }}
          >
            ☰
          </button>
          <button
            className="icon-btn"
            onClick={() => {
              if (uniqueProviders.length > 0) {
                navigate(`/calendar/${uniqueProviders[0].id}`);
              }
            }}
          >
            📅
          </button>
        </div>
      </div>

      <div className="provider-container">
        {/* 🔹 Sidebar */}
        <div className="sidebar fade-in-left">
          <input type="text" placeholder="Search Provider" />
          <input type="text" placeholder="Enter Specialty" />
          <input type="text" placeholder="Enter Location" />
          <button className="apply-btn">Apply</button>

          {/* 🔍 Search Input */}
          <input
            type="text"
            placeholder="Enter Text"
            className="search-input"
          />

          <p className="sidebar-note">
            You can search up to 5 providers to view their availability
            specifically.
          </p>
        </div>

        {/* 🔹 Main Content */}
        <div className="main fade-in-up">
          {/* Date Navigation */}
          <div className="date-nav">
            <button className="nav-btn">&lt;</button>
            <div className="dates">
              {[21, 22, 23, 24, 25, 26, 27].map((d) => (
                <button
                  key={d}
                  onClick={() => setActiveDate(d)}
                  className={`date-btn ${activeDate === d ? "active" : ""}`}
                >
                  {d}
                </button>
              ))}
            </div>
            <button className="nav-btn">&gt;</button>
          </div>

          {/* Info */}
          <div className="info">
            <p>Showing full schedules for Thu, {selectedDate}</p>
            <p className="subtext">
              Showing slots in the 8 am to 12 am window.
            </p>
          </div>

          {/* Legend */}
          <div className="legend slide-in">
            <span>
              <span className="legend-box online"></span> Online
            </span>
            <span>
              <span className="legend-box offline"></span> Offline
            </span>
            <span>
              <span className="legend-box both"></span> Online+Offline
            </span>
            <span>
              <span className="legend-box online-booked"></span> Online Booked
            </span>
            <span>
              <span className="legend-box offline-booked"></span> Offline Booked
            </span>
            <span>
              <span className="legend-box blocked"></span> Blocked
            </span>
          </div>

          {/* Providers */}
          {uniqueProviders.map((provider, index) => (
            <div
              key={provider.id}
              className="provider-card zoom-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="provider-header">
                <img src="/download.jpg" alt={provider.name} />
                <div>
                  <h3>{provider.name}</h3>
                  <Link to={`/calendar/${provider.id}`} className="view-btn">
                    View Calendar &gt;
                  </Link>
                </div>
              </div>
              <div className="slots">
                {timeSlots.map((time, i) => (
                  <div
                    key={time}
                    className={`${getColor(
                      provider.schedule[time] || "empty"
                    )} slot-animate`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    {time}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProviderCard;
