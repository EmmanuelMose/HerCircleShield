import React from "react";
import "./AlertOverlay.css";

export default function AlertOverlay({ wordDetected, onClose }) {
  return (
    <div className="alert-overlay">
      <p>⚠️ Harassment detected: "{wordDetected}"</p>
      <button className="btn-blue" onClick={onClose}>Close</button>
    </div>
  );
}
