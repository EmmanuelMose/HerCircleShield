import React from "react";
import "./ContactSupport.css";

export default function ContactSupport() {
  return (
    <div className="support-container">
      <h3>Contact Support</h3>
      <p>Need help? Reach out to a trained peer or professional:</p>
      <button className="btn-blue">Chat Now</button>
      <button className="btn-gray">Email Support</button>
    </div>
  );
}
