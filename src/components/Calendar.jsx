import { useState } from "react";
import Cell from "./Cell";
import DayGrid from "./DayGrid";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  const goPrev = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const goNext = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <button onClick={goPrev} style={{ fontSize: "18px" }}>
          ‹
        </button>
        <h2 style={{ margin: "0" }}>
          {monthName} {year}
        </h2>
        <button onClick={goNext} style={{ fontSize: "18px" }}>
          ›
        </button>
      </div>
      {/* existing grid rendering below */}
    </div>
  );
}
