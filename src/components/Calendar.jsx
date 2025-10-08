// src/components/Calendar.jsx
import React from "react";
import DayGrid from "./DayGrid";

export default function Calendar({ currentDate, setCurrentDate }) {
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  const goPrev = () => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 1,
      1
    );
    setCurrentDate(newDate);
  };

  const goNext = () => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      1
    );
    setCurrentDate(newDate);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          alignItems: "center",
          marginBottom: 6,
        }}
      >
        <button onClick={goPrev} style={{ padding: "8px 12px" }}>
          ‹
        </button>
        <h2 style={{ margin: 0 }}>
          {monthName} {year}
        </h2>
        <button onClick={goNext} style={{ padding: "8px 12px" }}>
          ›
        </button>
      </div>

      {/* DayGrid receives currentDate so it can render the exact month grid */}
      <DayGrid currentDate={currentDate} />
    </div>
  );
}
