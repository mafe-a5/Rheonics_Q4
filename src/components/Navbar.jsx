import { useEffect } from "react";
import Button from "react-bootstrap/Button";
import logoBlue from "../assets/Rheonics_Logo_blue_singleline-HQ.png";
import logoWhite from "../assets/Rheonics_Logo_blue_singleline_white 01.png";

export default function Navbar({ darkMode, setDarkMode, language, toggleLanguage }) {
  useEffect(() => {
    document.body.setAttribute("data-bs-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const darkBg = "linear-gradient(135deg, #001A33, #002347)";
  const lightBg = "#ffffff";

  return (
    <nav
      className="d-flex justify-content-between align-items-center px-4 py-3 shadow-sm"
      style={{
        background: darkMode ? darkBg : lightBg,
        color: darkMode ? "#FFFFFF" : "#000000",
        borderBottom: darkMode ? "none" : "1px solid #e0e0e0",
        transition: "all 0.4s ease",
      }}
    >
      {/* Logo */}
      <img
        src={darkMode ? logoWhite : logoBlue}
        alt="Rheonics Logo"
        style={{
          height: "38px",
          objectFit: "contain",
          transition: "opacity 0.3s ease",
        }}
      />

      <div className="d-flex align-items-center gap-3">
        <Button
          variant="link"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          style={{
            textDecoration: "none",
            color: darkMode ? "#FFFFFF" : "#0070C0",
            fontSize: "26px",
            lineHeight: "1",
            padding: "0",
            transition: "color 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.target.style.color = darkMode ? "#66CCFF" : "#005B99")
          }
          onMouseLeave={(e) =>
            (e.target.style.color = darkMode ? "#FFFFFF" : "#0070C0")
          }
        >
          {darkMode ? "☾" : "🔆"}
        </Button>

        <Button
          variant="link"
          onClick={toggleLanguage}
          style={{
            color: darkMode ? "#FFFFFF" : "#0070C0",
            fontWeight: "600",
            textDecoration: "none",
            fontSize: "16px",
            transition: "color 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.target.style.color = darkMode ? "#66CCFF" : "#005B99")
          }
          onMouseLeave={(e) =>
            (e.target.style.color = darkMode ? "#FFFFFF" : "#0070C0")
          }
        >
          {language === "en" ? "ES" : "EN"}
        </Button>
      </div>
    </nav>
  );
}