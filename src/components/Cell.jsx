// src/components/Cell.jsx
export default function Cell({ date, done, onClick, onDoubleClick }) {
  return (
    <div
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      style={{
        height: 54,
        borderRadius: 10,
        background: done ? "#4CAF50" : "#e6e6e6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      {date}
    </div>
  );
}
