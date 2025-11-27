import React from "react";
import "./PanicButton.css";

export default function PanicButton({ triggerEmergency }) {
  return (
    <button className="panic-btn" onClick={triggerEmergency}>
      🚨 PANIC BUTTON
    </button>
  );
}
