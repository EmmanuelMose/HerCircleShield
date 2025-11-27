import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Components
import Popup from "./components/popup/Popup";
import SupportBubble from "./components/supportbubble/SupportBubble";
import PanicButton from "./components/panicbutton/PanicButton";
import SafetyTools from "./components/safetytools/SafetyTools";
import EducationCenter from "./components/educationcenter/EducationCenter";
import HarassmentLogs from "./components/harassmentlogs/HarassmentLogs";
import AlertOverlay from "./components/alertoverlay/AlertOverlay";
import ContactSupport from "./components/contactsupport/ContactSupport";
import Settings from "./components/settings/Settings";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Popup />} />
      <Route path="/support-bubble" element={<SupportBubble />} />
      <Route path="/panic-button" element={<PanicButton />} />
      <Route path="/safety-tools" element={<SafetyTools />} />
      <Route path="/education-center" element={<EducationCenter />} />
      <Route path="/harassment-logs" element={<HarassmentLogs />} />
      <Route path="/alert-overlay" element={<AlertOverlay />} />
      <Route path="/contact-support" element={<ContactSupport />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

function App() {
  return (
    <>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>

      <Toaster
        position="top-right"
        toastOptions={{
          className: "",
          style: { fontSize: "14px", padding: "10px" },
          success: { style: { background: "green", color: "white" } },
          error: { style: { background: "red", color: "white" } },
          info: { style: { background: "blue", color: "white" } },
        }}
      />
    </>
  );
}

export default App;
