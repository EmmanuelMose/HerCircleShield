import React from "react";
import "./Popup.css";

export default function Popup({ openSupport, openPanic }) {
  return (
    <div className="popup-container">
      <h2>HerCircle Shield</h2>
      <p>Quick tools to protect and support you online</p>

      <button className="btn-red" onClick={openPanic}>
        Panic Button
      </button>

      <button className="btn-blue" onClick={openSupport}>
        Open Support Bubble
      </button>

      <button className="btn-gray">
        Safety Tools
      </button>

      <button className="btn-gray">
        Education Center
      </button>
    </div>
  );
}
