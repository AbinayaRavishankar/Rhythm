export default function Cell({ date, done, isPast, onClick, onDoubleClick }) {
  const background = isPast
    ? done
      ? "#1C651B"
      : "#808080"
    : done
    ? "#4CAF50"
    : "#E5E4E2";
  const opacity = isPast ? 0.8 : 1;
  const cursor = isPast ? "default" : "pointer";

  return (
    <div
      onClick={isPast ? undefined : onClick} 
      onDoubleClick={onDoubleClick}
      style={{
        height: 54,
        borderRadius: 10,
        background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        cursor,
        userSelect: "none",
        opacity, // dim the past ones
        transition: "background 0.3s, opacity 0.3s",
      }}
    >
      {date}
    </div>
  );
}
