export default function Cell({ done, onClick, onDoubleClick, date }) {
  return (
    <div
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      style={{
        width: "50px",
        height: "50px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "8px",
        backgroundColor: done ? "#4CAF50" : "#ddd",
        color: done ? "white" : "black",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "all 0.2s ease",
        userSelect: "none",
      }}
    >
      {date}
    </div>
  );
}
