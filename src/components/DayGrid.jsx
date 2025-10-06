import { useState, useEffect } from "react";
import Cell from "./Cell";
import NotesModal from "./NotesModal";
import { saveProgress, loadProgress } from "../utils/storage";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function DayGrid() {
  const today = new Date();
  const [days, setDays] = useState([]);
  const [notes, setNotes] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);

  const year = today.getFullYear();
  const month = today.getMonth(); // 0-based (0 = Jan)
  const startOfMonth = new Date(year, month, 1);
  const endOfMonth = new Date(year, month + 1, 0);
  const totalDays = endOfMonth.getDate();

  // how many blank slots before the first day
  const startDay = startOfMonth.getDay();

  const getDateLabel = (day) => {
    const date = new Date(year, month, day);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  useEffect(() => {
    const saved = loadProgress();
    if (saved) {
      setDays(saved.days || {});
      setNotes(saved.notes || {});
    }
  }, []);

  const toggleDay = (day) => {
    const dateKey = getDateLabel(day);
    const updated = { ...days, [dateKey]: !days[dateKey] };
    setDays(updated);
    saveProgress({ days: updated, notes });
  };

  const openNote = (day) => {
    const dateKey = getDateLabel(day);
    setSelectedDate(dateKey);
  };

  const saveNote = (dateLabel, text) => {
    const updatedNotes = { ...notes, [dateLabel]: text };
    setNotes(updatedNotes);
    saveProgress({ days, notes: updatedNotes });
    setSelectedDate(null);
  };

  const renderCells = () => {
    const cells = [];

    // blank cells before start
    for (let i = 0; i < startDay; i++) {
      cells.push(<div key={`empty-${i}`}></div>);
    }

    for (let d = 1; d <= totalDays; d++) {
      const dateKey = getDateLabel(d);
      const done = days[dateKey];
      cells.push(
        <Cell
          key={dateKey}
          done={done}
          onClick={() => toggleDay(d)}
          onDoubleClick={() => openNote(d)}
          date={d}
        />
      );
    }

    return cells;
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2 style={{ marginTop: "20px" }}>
        {today.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "8px",
          padding: "20px",
          maxWidth: "400px",
          margin: "auto",
          userSelect: "none",
        }}
      >
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            style={{
              fontWeight: "bold",
              marginBottom: "5px",
              textAlign: "center",
              fontSize: "14px",
            }}
          >
            {day}
          </div>
        ))}

        {renderCells()}
      </div>

      <NotesModal
        isOpen={selectedDate !== null}
        onClose={() => setSelectedDate(null)}
        onSave={saveNote}
        dateLabel={selectedDate}
        note={notes[selectedDate]}
      />
    </div>
  );
}
