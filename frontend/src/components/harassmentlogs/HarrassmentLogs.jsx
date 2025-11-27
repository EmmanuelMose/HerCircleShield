import React from "react";
import "./HarrassmentLogs.css";

export default function HarassmentLogs({ logs }) {
  return (
    <div className="logs-container">
      <h3>Harassment Logs</h3>
      {logs.length === 0 ? (
        <p>No incidents detected yet.</p>
      ) : (
        <ul>
          {logs.map((log, index) => (
            <li key={index}>{log}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
