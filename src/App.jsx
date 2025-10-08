// src/App.jsx
import React, { useState } from "react";
import Calendar from "./components/Calendar";
import "./index.css";

export default function App() {
  // single source of truth for the visible month
  const [currentDate, setCurrentDate] = useState(new Date()); // defaults to today

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1 style={{ fontSize: "40px" }}>
        Rangan <span>👺</span>
      </h1>
      <p>Tap the squares to mark your day done</p>

      {/* pass currentDate + setter into Calendar */}
      <Calendar currentDate={currentDate} setCurrentDate={setCurrentDate} />
    </div>
  );
}
