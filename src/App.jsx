import { useState } from "react";
import SensorOrderForm from "./components/SensorOrderForm";
import Navbar from "./components/Navbar";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "en" ? "es" : "en"));

  return (
    <div
      className="min-vh-100"
      style={{
        background: darkMode
          ? "linear-gradient(135deg, #000D1A, #001A33)"
          : "linear-gradient(135deg, #e6f3ff, #ffffff)",
        transition: "background 0.5s ease",
      }}
    >
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        toggleLanguage={toggleLanguage}
      />
      <div className="d-flex justify-content-center align-items-center py-5">
        <SensorOrderForm darkMode={darkMode} language={language} />
      </div>
    </div>
  );
}