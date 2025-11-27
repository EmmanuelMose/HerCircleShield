import React from "react";
import "./SupportBubble.css";

export default function SupportBubble({ closeBubble }) {
  return (
    <div className="bubble-container">
      <h3>Support Bubble</h3>
      <p>You are not alone. Reach out anytime.</p>
      <button className="btn-green">I feel unsafe</button>
      <button className="btn-blue">I need emotional support</button>
      <button className="btn-close" onClick={closeBubble}>Close</button>
    </div>
  );
}
