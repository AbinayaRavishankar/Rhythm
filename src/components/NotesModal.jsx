import { useState, useEffect } from "react";

export default function NotesModal({
  isOpen,
  onClose,
  onSave,
  dateLabel,
  note,
}) {
  const [text, setText] = useState(note || "");
  const [editable, setEditable] = useState(true);

  useEffect(() => {
    setText(note || "");

    if (dateLabel) {
      const now = new Date();
      const target = new Date(dateLabel);
      setEditable(
        target >= new Date(now.getFullYear(), now.getMonth(), now.getDate())
      );
    }
  }, [note, dateLabel]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px 25px",
          borderRadius: "12px",
          width: "320px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        }}
      >
        <h3 style={{ marginBottom: "10px", fontWeight: "600" }}>
          Notes for {dateLabel}
        </h3>

        <textarea
          style={{
            width: "100%",
            height: "120px",
            marginTop: "10px",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            resize: "none",
            fontSize: "14px",
            backgroundColor: editable ? "#fff" : "#f5f5f5",
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          readOnly={!editable}
        ></textarea>

        <div
          style={{
            marginTop: "15px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {editable ? (
            <button
              onClick={() => onSave(dateLabel, text)}
              style={{ backgroundColor: "#4CAF50", color: "#fff" }}
            >
              Save
            </button>
          ) : (
            <span style={{ color: "#888", fontSize: "13px" }}>
              Past notes locked
            </span>
          )}
          <button
            onClick={onClose}
            style={{ backgroundColor: "#999", color: "#fff" }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
