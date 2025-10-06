import React from "react";
import Calendar from "./components/Calendar";
import DayGrid from "./components/DayGrid";
function App() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>
        Rangan <span style={{ fontSize: "1.5rem" }}>👺</span>
      </h1>
      <p>Tap the squares to mark your day done</p>
      <Calendar />
      <DayGrid />
    </div>
  );
}

export default App;
