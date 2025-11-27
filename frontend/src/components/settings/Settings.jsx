import React from "react";
import "./Settings.css";

export default function Settings() {
  return (
    <div className="settings-container">
      <h3>Settings</h3>
      <label>
        <input type="checkbox" /> Enable harassment detection
      </label>

      <label>
        <input type="checkbox" /> Dark Mode
      </label>

      <label>
        <input type="checkbox" /> Notify emergency contacts
      </label>
    </div>
  );
}
