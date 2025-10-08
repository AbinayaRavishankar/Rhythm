// src/components/DayGrid.jsx
import React, { useState, useEffect, useRef } from "react"; // 👈 Import useRef
import Cell from "./Cell";
import NotesModal from "./NotesModal";
import { loadProgress, saveProgress } from "../utils/storage";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toKey(date) {
  // returns yyyy-mm-dd
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function DayGrid({ currentDate }) {
  const [data, setData] = useState({});
  const [selectedDateKey, setSelectedDateKey] = useState(null);

  const isInitialMount = useRef(true); // Load data once on mount

  useEffect(() => {
    const saved = loadProgress();
    setData(saved);
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false; // Mark as loaded
    } else {
      saveProgress(data);
    }
  }, [data]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const startOfMonth = new Date(year, month, 1);
  const totalDays = new Date(year, month + 1, 0).getDate();
  const startDay = startOfMonth.getDay(); // 0..6

  const cells = []; // leading blanks
  for (let i = 0; i < startDay; i++) cells.push(null);

  for (let d = 1; d <= totalDays; d++) {
    const dateObj = new Date(year, month, d);
    const key = toKey(dateObj);
    const cellInfo = data[key] || { done: false, note: "" };
    cells.push({ day: d, key, ...cellInfo });
  }

  const toggleDone = (key) => {
    const today = new Date();
    const clickedDate = new Date(key); // key is yyyy-mm-dd

    // Reset times for fair comparison
    today.setHours(0, 0, 0, 0);
    clickedDate.setHours(0, 0, 0, 0);

    // Prevent marking past dates
    if (clickedDate < today) {
      alert("You can't mark past days!");
      return;
    }

    setData((prev) => {
      const prevItem = prev[key] || { done: false, note: "" };
      const next = { ...prev, [key]: { ...prevItem, done: !prevItem.done } };
      return next;
    });
  };


  const openNotes = (key) => {
    setSelectedDateKey(key);
  };

  const saveNote = (key, noteText) => {
    setData((prev) => {
      const prevItem = prev[key] || { done: false, note: "" }; // Create a new object for the key to ensure React detects the change
      const next = { ...prev, [key]: { ...prevItem, note: noteText } };
      return next;
    });
    setSelectedDateKey(null);
  };
  

  return (
    <div style={{ maxWidth: 520, margin: "auto" }}>
      {" "}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 8,
          marginBottom: 8,
        }}
      >
        {" "}
        {WEEKDAYS.map((w) => (
          <div key={w} style={{ fontWeight: "600", textAlign: "center" }}>
            {w}{" "}
          </div>
        ))}{" "}
      </div>{" "}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 8,
        }}
      >
        {" "}
        {cells.map((cell, i) => {
          if (!cell) return <div key={`blank-${i}`} style={{ height: 54 }} />;
            const today = new Date();
            const cellDate = new Date(cell.key);
            today.setHours(0, 0, 0, 0);
            cellDate.setHours(0, 0, 0, 0);
            const isPast = cellDate < today;

          return (
            <Cell
              className="day-cell"
              key={cell.key}
              date={cell.day}
              done={cell.done}
              isPast={isPast}
              onClick={() => toggleDone(cell.key)}
              onDoubleClick={() => openNotes(cell.key)}
            />
          );
        })}{" "}
      </div>{" "}
      <NotesModal
        isOpen={!!selectedDateKey}
        dateLabel={selectedDateKey}
        note={(selectedDateKey && data[selectedDateKey]?.note) || ""}
        onClose={() => setSelectedDateKey(null)}
        onSave={(key, text) => saveNote(key, text)}
      />{" "}
    </div>
  );
}
